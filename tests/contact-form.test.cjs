const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function setup(fetchResponse) {
  const element = (value = '') => ({
    value, disabled: false, hidden: true, dataset: {}, innerHTML: 'Enviar projeto',
    textContent: '', validityMessage: '', focused: false,
    setCustomValidity(message) { this.validityMessage = message; },
    focus() { this.focused = true; }
  });
  const handlers = {};
  const name = element('  Cliente Teste  ');
  const description = element('  Preciso de um site para apresentar os serviços da minha empresa.  ');
  const visitorEmail = element('cliente@example.com');
  const phone = element('(11) 99999-9999');
  const honey = element('');
  const button = element();
  const status = element();
  const fields = [name, visitorEmail, phone, description, honey];
  const form = {
    action: 'https://formsubmit.co/destinatario@example.com', resets: 0, attributes: {},
    elements: { namedItem: () => honey },
    querySelector: () => button, querySelectorAll: () => fields,
    addEventListener(type, handler) { handlers[type] = handler; },
    setAttribute(key, value) { this.attributes[key] = value; },
    removeAttribute(key) { delete this.attributes[key]; },
    reportValidity() { return !name.validityMessage && !description.validityMessage; },
    reset() { this.resets++; fields.forEach(field => field.value = ''); }
  };
  const nodes = { '#contact-form': form, '#form-status': status, '#contact-name': name, '#contact-description': description };
  const calls = [];
  const scope = {
    document: { querySelector: selector => nodes[selector] },
    window: { location: { href: 'https://example.com/portfolio/#contact-form' }, setTimeout, clearTimeout },
    AbortController,
    FormData: class {
      *[Symbol.iterator]() {
        yield ['nome', name.value]; yield ['email', visitorEmail.value];
        yield ['telefone', phone.value]; yield ['projeto', description.value];
        yield ['_subject', 'Novo projeto']; yield ['_template', 'table']; yield ['_honey', honey.value];
      }
    },
    fetch: async (url, options) => { calls.push({ url, options }); return fetchResponse(url, options); }
  };
  const source = fs.readFileSync(path.join(__dirname, '../js/script.js'), 'utf8');
  vm.runInNewContext(source.slice(source.indexOf('// Formulário')), scope);
  return { form, name, description, honey, button, fields, status, calls, submit: () => handlers.submit({ preventDefault() {} }) };
}

const success = async () => ({ ok: true, json: async () => ({ success: 'true', message: 'Form submitted successfully' }) });

test('envia os campos por POST para o destinatário configurado e confirma apenas após a resposta', async () => {
  const state = setup(success);
  await state.submit();
  assert.equal(state.calls[0].url, 'https://formsubmit.co/ajax/destinatario@example.com');
  assert.equal(state.calls[0].options.method, 'POST');
  const body = JSON.parse(state.calls[0].options.body);
  assert.equal(body.nome, 'Cliente Teste');
  assert.equal(body.email, 'cliente@example.com');
  assert.equal(body._url, 'https://example.com/portfolio/');
  assert.equal(state.form.resets, 1);
  assert.equal(state.status.dataset.state, 'success');
  assert.equal(state.status.focused, true);
  assert.equal(state.button.disabled, false);
});

test('rejeita nome composto apenas por espaços sem fazer requisição', async () => {
  const state = setup(success);
  state.name.value = '   ';
  await state.submit();
  assert.equal(state.calls.length, 0);
  assert.ok(state.name.validityMessage);
});

test('não confirma sucesso quando o provedor rejeita a submissão', async () => {
  const state = setup(async () => ({ ok: true, json: async () => ({ success: false }) }));
  const original = state.description.value;
  await state.submit();
  assert.equal(state.status.dataset.state, 'error');
  assert.equal(state.form.resets, 0);
  assert.equal(state.description.value, original);
  assert.equal(state.button.disabled, false);
});

test('falha de rede preserva os campos e restaura os controles', async () => {
  const state = setup(async () => { throw new TypeError('Network failure'); });
  await state.submit();
  assert.equal(state.status.dataset.state, 'error');
  assert.equal(state.form.resets, 0);
  assert.equal(state.fields.every(field => !field.disabled), true);
  assert.equal(state.form.attributes['aria-busy'], undefined);
});

test('bloqueia submissões duplicadas enquanto aguarda o serviço', async () => {
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  const state = setup(async () => pending);
  const first = state.submit();
  assert.equal(state.button.disabled, true);
  await state.submit();
  assert.equal(state.calls.length, 1);
  release(await success());
  await first;
  assert.equal(state.button.disabled, false);
});

test('informa ativação pendente sem afirmar entrega ao destinatário', async () => {
  const state = setup(async () => ({ ok: true, json: async () => ({ success: true, message: 'Please activate your form' }) }));
  await state.submit();
  assert.equal(state.status.dataset.state, 'pending');
});

test('ignora preenchimento do campo antispam', async () => {
  const state = setup(success);
  state.honey.value = 'spam';
  await state.submit();
  assert.equal(state.calls.length, 0);
});
