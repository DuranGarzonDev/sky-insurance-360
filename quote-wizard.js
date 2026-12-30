(() => {
  'use strict';

  const dialog = document.querySelector('#quote-wizard');
  const form = dialog.querySelector('form');
  const content = dialog.querySelector('#wizard-content');
  const title = dialog.querySelector('#wizard-title');
  const progress = dialog.querySelector('#wizard-progress');
  const back = dialog.querySelector('#wizard-back');
  const next = dialog.querySelector('#wizard-next');
  const send = dialog.querySelector('#wizard-send');
  const flows = window.SKY_QUOTE_FLOWS;
  const currency = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  const year = new Date().getFullYear();
  let flow, branch, stepIndex, values, context, trigger, previousFlow, attachedDocs = {};

  const WORLD_ICONS = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.7a5.5 5.5 0 0 0-7.8 0L12 6.8l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6z"/><path d="m13 7-4 6h3l-1 4 4-6h-3z"/></svg>',
    landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 18h16M6 10v8M10 10v8M14 10v8M18 10v8M3 10l9-6 9 6z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    crane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M8 21V5l13 2M8 5 4 9m13-2v5m0 0a2 2 0 1 0 2 2"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-10 5 2 2 4-4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>'
  };

  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const visible = (item, source = values) => !item.when || source[item.when[0]] === item.when[1];
  const steps = () => (branch?.steps || flow.steps || []).filter(step => visible(step));

  function control(field, value) {
    const definitions = {
      plate: { type: 'text', pattern: '[A-Za-z]{3}[0-9]{3}', maxLength: 6, placeholder: 'Ej. ABC123', autocomplete: 'off' },
      motoPlate: { type: 'text', pattern: '[A-Za-z]{3}[0-9]{2}[A-Za-z0-9]', maxLength: 6, placeholder: 'Ej. ABC12D', autocomplete: 'off' },
      ciiu: { type: 'text', pattern: '[0-9]{4}', maxLength: 4, inputMode: 'numeric' },
      year: { type: 'number', min: 1900, max: year + 2 },
      number: { type: 'number', min: 0 },
      tel: { type: 'tel', pattern: '[+0-9 ]{7,20}', autocomplete: 'tel' },
      email: { type: 'email', autocomplete: 'email' },
      date: { type: 'date' },
      text: { type: 'text', maxLength: 120 }
    };
    const input = element(field.type === 'select' ? 'select' : field.type === 'textarea' ? 'textarea' : 'input');
    if (field.type === 'select') {
      input.append(new Option('Selecciona una opción', ''));
      for (const option of field.choices) input.append(new Option(option, option));
    } else if (field.type === 'textarea') {
      input.maxLength = 280;
      input.rows = 3;
    } else {
      Object.assign(input, definitions[field.type] || definitions.text);
    }
    if (field.placeholder && field.type !== 'select') input.placeholder = field.placeholder;
    input.required = !field.optional;
    if (field.max !== undefined) input.max = field.max;
    input.value = value ?? '';
    return input;
  }

  function validateSpanishDocument(idType, raw) {
    const clean = (raw || '').trim();
    if (!clean) return 'Ingresa tu número de documento.';
    if (/^([0-9])\1+$/.test(clean.replace(/[\s.-]/g, ''))) return 'Ingresa un número de documento real (no todos los dígitos iguales).';
    if (idType === 'Cédula de ciudadanía') {
      if (!/^[0-9]{6,10}$/.test(clean)) return 'La cédula de ciudadanía debe tener entre 6 y 10 dígitos numéricos.';
    } else if (idType === 'NIT') {
      if (!/^[0-9]{8,10}(-[0-9])?$/.test(clean)) return 'Ingresa un NIT válido de 8 a 10 dígitos (puedes incluir -dígito de verificación).';
    } else if (idType === 'Cédula de extranjería') {
      if (!/^[A-Za-z0-9]{5,12}$/.test(clean)) return 'Ingresa una cédula de extranjería válida (5 a 12 caracteres).';
    } else if (clean.length < 5) {
      return 'Ingresa un número de documento válido de al menos 5 caracteres.';
    }
    return '';
  }

  function validateActiveStepSpanish() {
    const seq = steps();
    const curStep = seq[stepIndex];
    if (!curStep) return true;
    const activeWrappers = [...content.querySelectorAll('[data-field]:not([hidden])')];
    const currentVals = { ...values };
    for (const w of activeWrappers) currentVals[w.dataset.field] = read(w);

    for (const wrapper of activeWrappers) {
      const key = wrapper.dataset.field;
      const type = wrapper.dataset.type;
      const field = curStep.fields.find(f => f.key === key);
      if (!field) continue;

      // Clear previous custom validity
      wrapper.querySelectorAll('input, select, textarea').forEach(el => el.setCustomValidity(''));

      if (type === 'select' && wrapper.querySelector('input[type="radio"]')) {
        if (!field.optional && !currentVals[key]) {
          const firstRadio = wrapper.querySelector('input[type="radio"]');
          firstRadio.setCustomValidity(`Selecciona una opción para "${field.label}".`);
          firstRadio.reportValidity();
          return false;
        }
        continue;
      }
      if (['fleet', 'family'].includes(type)) {
        for (const row of wrapper.querySelectorAll('.wizard-row')) {
          for (const inp of row.querySelectorAll('[data-row-field]')) {
            inp.setCustomValidity('');
            const val = inp.value.trim();
            if (inp.required && !val) {
              inp.setCustomValidity('Completa este campo.');
              inp.reportValidity();
              return false;
            }
            if (inp.dataset.rowField === 'plate' && val && !/^[A-Za-z]{3}[0-9]{2}[A-Za-z0-9]$/.test(val)) {
              inp.setCustomValidity('Ingresa una placa válida (ej. ABC123).');
              inp.reportValidity();
              return false;
            }
          }
        }
        continue;
      }
      const input = wrapper.querySelector('input, select, textarea');
      if (!input) continue;
      const val = read(wrapper);

      if (type === 'consent' && !val) {
        input.setCustomValidity('Debes autorizar el tratamiento de tus datos para continuar.');
        input.reportValidity();
        return false;
      }
      if (!field.optional && !val) {
        input.setCustomValidity(`Completa el campo "${field.label}".`);
        input.reportValidity();
        return false;
      }
      if (key === 'document' && val) {
        const docErr = validateSpanishDocument(currentVals.idType || values.idType, val);
        if (docErr) {
          input.setCustomValidity(docErr);
          input.reportValidity();
          return false;
        }
      }
      if (type === 'plate' && val && !/^[A-Z]{3}[0-9]{3}$/.test(val)) {
        input.setCustomValidity('Ingresa una placa válida de 6 caracteres (ej. ABC123).');
        input.reportValidity();
        return false;
      }
      if (type === 'motoPlate' && val && !/^[A-Z]{3}[0-9]{2}[A-Z0-9]$/.test(val)) {
        input.setCustomValidity('Ingresa una placa válida de moto (ej. ABC12D).');
        input.reportValidity();
        return false;
      }
      if (type === 'year' && val) {
        const y = Number(val);
        if (!Number.isInteger(y) || y < 1900 || y > year + 2) {
          input.setCustomValidity(`Ingresa un año válido entre 1900 y ${year + 2}.`);
          input.reportValidity();
          return false;
        }
      }
      if (type === 'tel' && val && !/^[+0-9 ]{7,20}$/.test(val)) {
        input.setCustomValidity('Ingresa un número de celular válido (7 a 20 dígitos).');
        input.reportValidity();
        return false;
      }
      if (type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        input.setCustomValidity('Ingresa un correo electrónico válido (ej. nombre@correo.com).');
        input.reportValidity();
        return false;
      }
      if (type === 'ciiu' && val && !/^[0-9]{4}$/.test(val)) {
        input.setCustomValidity('El código CIIU debe tener 4 dígitos numéricos.');
        input.reportValidity();
        return false;
      }
    }
    return true;
  }

  function makeHelpTrigger(text, label) {
    const btn = element('button', 'i', 'field-help-btn');
    btn.type = 'button';
    btn.dataset.help = text;
    btn.setAttribute('aria-label', 'Explicación sobre ' + label);
    return btn;
  }

  function listControl(field, items) {
    const root = element('fieldset', '', 'wizard-list');
    const legend = element('legend', '');
    legend.append(document.createTextNode(field.label));
    if (field.help) legend.append(document.createTextNode(' '), makeHelpTrigger(field.help, field.label));
    root.append(legend);
    const list = element('div', '', 'wizard-rows');
    const family = field.type === 'family';
    const definitions = family
      ? [{ key: 'relationship', label: 'Parentesco', type: 'select', choices: ['Cónyuge o pareja', 'Hijo/a', 'Padre o madre', 'Otro'] }, { key: 'birth', label: 'Fecha de nacimiento', type: 'date' }]
      : [{ key: 'plate', label: 'Placa', type: 'plate' }, { key: 'year', label: 'Modelo (año)', type: 'year' }, { key: 'lien', label: 'Prenda financiera', type: 'select', choices: ['No', 'Sí'] }];
    const add = (initial = {}) => {
      const row = element('div', '', 'wizard-row');
      for (const definition of definitions) {
        const label = element('label', definition.label);
        const input = control(definition, initial[definition.key]);
        input.dataset.rowField = definition.key;
        label.append(input);
        row.append(label);
      }
      const remove = element('button', 'Quitar', 'wizard-secondary');
      remove.type = 'button';
      remove.addEventListener('click', () => {
        row.remove();
        addButton.disabled = false;
        addButton.focus();
        if (!family && !list.children.length) add();
      });
      row.append(remove);
      list.append(row);
      addButton.disabled = list.children.length >= 10;
      return row;
    };
    const addButton = element('button', family ? '+ Agregar persona' : '+ Agregar vehículo', 'wizard-secondary');
    addButton.type = 'button';
    addButton.addEventListener('click', () => add().querySelector('input, select').focus());
    root.append(list, addButton);
    for (const item of items || (family ? [] : [{}])) add(item);
    return root;
  }

  function fieldControl(field) {
    const value = values[field.key];
    if (['fleet', 'family'].includes(field.type)) return listControl(field, value);
    if (field.type === 'select' && field.chips) {
      const group = element('fieldset', '', 'wizard-options wizard-chips');
      const leg = element('legend', '');
      leg.append(document.createTextNode(field.label));
      if (field.help) leg.append(document.createTextNode(' '), makeHelpTrigger(field.help, field.label));
      group.append(leg);
      const wrap = element('div', '', 'wizard-chip-list');
      for (const option of field.choices) {
        const label = element('label', '', 'wizard-chip');
        const radio = element('input');
        radio.type = 'radio';
        radio.name = 'chip_' + field.key;
        radio.value = option;
        radio.required = !field.optional;
        radio.checked = value === option;
        label.append(radio, element('span', option));
        wrap.append(label);
      }
      group.append(wrap);
      return group;
    }
    if (field.type === 'checkboxes') {
      const group = element('fieldset', '', field.chips ? 'wizard-options wizard-chips' : 'wizard-options');
      const head = element('legend', '');
      head.append(document.createTextNode(field.label));
      if (field.help) head.append(document.createTextNode(' '), makeHelpTrigger(field.help, field.label));
      group.append(head);
      if (field.hint) group.append(element('small', field.hint, 'wizard-field-hint'));
      const container = field.chips ? element('div', '', 'wizard-chip-list') : group;
      for (const option of field.choices) {
        const label = element('label', '', field.chips ? 'wizard-chip' : 'wizard-check');
        const check = element('input');
        check.type = 'checkbox';
        check.value = option;
        check.checked = value?.includes(option) || false;
        label.append(check, field.chips ? element('span', option) : option);
        container.append(label);
      }
      if (field.chips) group.append(container);
      return group;
    }
    if (field.type === 'toggle') {
      const label = element('label', '', 'wizard-check wizard-inline-toggle');
      const input = element('input');
      input.type = 'checkbox';
      input.checked = Boolean(value);
      label.append(input, field.label);
      return label;
    }
    if (field.type === 'consent') {
      const label = element('label', '', 'wizard-check wizard-consent');
      const input = element('input');
      input.type = 'checkbox';
      input.required = true;
      input.checked = Boolean(value);
      label.append(input, field.label);
      return label;
    }
    const label = element('label', '');
    const textSpan = element('span', '', 'wizard-label-row');
    textSpan.append(document.createTextNode(field.label + (field.optional ? ' (opcional)' : ' *')));
    if (field.help) textSpan.append(makeHelpTrigger(field.help, field.label));
    label.append(textSpan, control(field, value));
    return label;
  }

  function read(wrapper) {
    const type = wrapper.dataset.type;
    if (['fleet', 'family'].includes(type)) {
      return [...wrapper.querySelectorAll('.wizard-row')].map(row =>
        Object.fromEntries([...row.querySelectorAll('[data-row-field]')].map(input => [input.dataset.rowField, input.value.trim()])));
    }
    if (type === 'checkboxes') return [...wrapper.querySelectorAll('input:checked')].map(input => input.value);
    if (type === 'select' && wrapper.querySelector('input[type="radio"]')) {
      return wrapper.querySelector('input[type="radio"]:checked')?.value || '';
    }
    const input = wrapper.querySelector('input, select, textarea');
    if (type === 'consent' || type === 'toggle') return input.checked ? (type === 'toggle' ? 'Sí' : true) : '';
    return (type === 'plate' || type === 'motoPlate') ? input.value.trim().toUpperCase() : input.value.trim();
  }

  function updatePymesTotal() {
    const totalEl = content.querySelector('#pymes-declared-total');
    if (!totalEl) return;
    let total = 0;
    for (const input of content.querySelectorAll('[data-money-sum="true"]')) {
      const n = Number(input.value);
      if (n > 0) total += n;
    }
    totalEl.textContent = currency.format(total);
  }

  function updateConditions() {
    const fields = [...content.querySelectorAll('[data-field]')];
    const current = { ...values };
    for (const wrapper of fields) current[wrapper.dataset.field] = read(wrapper);
    for (const wrapper of fields) {
      const field = steps()[stepIndex].fields.find(item => item.key === wrapper.dataset.field);
      if (!field) continue;
      wrapper.hidden = !visible(field, current);
      for (const input of wrapper.querySelectorAll('input, select, textarea')) input.disabled = wrapper.hidden;
    }
    updatePymesTotal();
  }

  function save() {
    for (const wrapper of content.querySelectorAll('[data-field]:not([hidden])')) values[wrapper.dataset.field] = read(wrapper);
  }

  function summaryValue(field, value) {
    if (!value || (Array.isArray(value) && !value.length)) return '';
    if (field.type === 'fleet') return value.map(row => [row.plate.toUpperCase(), row.year, 'prenda ' + row.lien.toLowerCase()].join(' · ')).join('; ');
    if (field.type === 'family') return value.map(row => row.relationship + ' · ' + row.birth).join('; ');
    if (Array.isArray(value)) return value.join(', ');
    if (field.money) return currency.format(value);
    return value;
  }

  function rows() {
    return steps().flatMap(step => step.fields
      .filter(field => field.type !== 'consent' && visible(field))
      .map(field => [field.label, summaryValue(field, values[field.key])])
      .filter(([, value]) => value));
  }

  function buildWhatsappUrl(details) {
    const message = ['Hola, equipo de Sky. Quiero solicitar una cotización de ' + (branch?.label || flow.title) + '.', '', ...details.map(([label, value]) => label + ': ' + value)].join('\n');
    return 'https://wa.me/' + context.phone + '?text=' + encodeURIComponent(message);
  }

  function showReview(target = content) {
    const details = rows();
    const list = element('dl', '', 'wizard-summary');
    if (context.insurer) details.unshift(['Aseguradora de preferencia', context.insurer]);
    for (const [label, value] of details) list.append(element('dt', label), element('dd', value));
    target.append(list);
    if (flow.documentHint) target.append(element('p', flow.documentHint, 'wizard-hint'));
    target.append(element('p', 'WhatsApp abrirá el mensaje preparado. Confirma el envío desde la conversación.', 'wizard-hint'));
    send.href = buildWhatsappUrl(details);
  }

  function makeFieldWrapper(field, isSum) {
    const wrapper = element('div', '', 'wizard-field' + (field.full ? ' is-full' : ''));
    wrapper.dataset.field = field.key;
    wrapper.dataset.type = field.type;
    if (field.group) wrapper.dataset.group = field.group;
    wrapper.append(fieldControl(field));
    if (isSum && field.money) {
      const inp = wrapper.querySelector('input');
      if (inp) inp.dataset.moneySum = 'true';
    }
    return wrapper;
  }

  function selectBranch(option) {
    if (option.route) {
      previousFlow = flow;
      flow = flows[option.route];
      stepIndex = -1;
    } else {
      if (branch !== option) values = {};
      branch = option;
      stepIndex = 0;
    }
    render();
  }

  function goBack() {
    if (stepIndex === -1 && previousFlow) {
      flow = previousFlow;
      previousFlow = null;
      branch = null;
      values = {};
    } else if (stepIndex === -1 || (stepIndex === 0 && !flow.choices)) {
      dialog.close();
      return;
    } else {
      save();
      stepIndex--;
    }
    render();
  }

  /* Custom world renderers */
  function renderVidaSalud(sequence, choosing, reviewing) {
    const root = element('div', '', 'world-stage world-vida');
    if (choosing) {
      const top = element('div', '', 'vida-topbar');
      const logo = element('img', '', 'vida-logo');
      logo.src = 'assets/sky-logo.svg';
      logo.alt = 'Sky Insurance';
      const hero = element('div', '', 'vida-hero');
      hero.append(element('small', flow.heroKicker), element('h2', flow.heroTitle), element('p', flow.heroSub));
      top.append(logo, hero, element('div', '', 'vida-spacer'));
      root.append(top);

      const cards = element('div', '', 'vida-chooser');
      for (const option of flow.choices) {
        const card = element('div', '', 'vida-card vida-card-' + option.placement);
        const iconWrap = element('div', '', 'vida-icon-ring');
        iconWrap.innerHTML = WORLD_ICONS[option.icon] || '';
        const box = element('div', '', 'vida-card-box');
        if (option.placement === 'bottom') {
          const row = element('div', '', 'vida-card-row');
          row.append(iconWrap);
          const copy = element('div', '');
          copy.append(element('strong', option.label), element('span', option.description));
          row.append(copy);
          box.append(row);
        } else {
          card.append(iconWrap);
          box.append(element('strong', option.label), element('span', option.description));
        }
        const btn = element('button', option.cta, 'vida-cta');
        btn.type = 'button';
        btn.addEventListener('click', () => selectBranch(option));
        box.append(btn);
        card.append(box);
        cards.append(card);
      }
      root.append(cards);

      const foot = element('div', '', 'vida-bottombar');
      const backBtn = element('button', '‹ Volver a Mundo Sky', 'world-pill-btn');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () => dialog.close());
      const infoBtn = element('a', 'Condiciones y clausulados ↗', 'world-pill-btn');
      infoBtn.href = 'https://wa.me/' + context.phone + '?text=' + encodeURIComponent('Hola, quiero consultar condiciones y clausulados de Vida y Salud.');
      infoBtn.target = '_blank';
      infoBtn.rel = 'noopener noreferrer';
      foot.append(backBtn, infoBtn);
      root.append(foot);
      content.append(root);
      return;
    }

    const panel = element('div', '', 'vida-sheet');
    const head = element('div', '', 'vida-sheet-head');
    const headLeft = element('div', '', 'vida-sheet-title');
    const badge = element('span', '', 'vida-sheet-badge');
    badge.innerHTML = reviewing ? WORLD_ICONS.check : (WORLD_ICONS[branch.icon] || WORLD_ICONS.heart);
    const titleWrap = element('div', '');
    titleWrap.append(
      element('h2', reviewing ? 'Revisa tu solicitud' : sequence[stepIndex].title),
      element('p', reviewing ? (branch.label + ' · Verifica tus datos antes de enviar') : (sequence[stepIndex].subtitle || 'Solicitud de cotización'))
    );
    headLeft.append(badge, titleWrap);

    const stepper = element('div', '', 'vida-stepper');
    [
      ['1', 'Elige tu seguro', false],
      ['2', 'Tus datos', !reviewing],
      ['3', 'Revisa y envía', reviewing]
    ].forEach(([num, label, active]) => {
      const pill = element('span', '', 'vida-step-pill' + (active ? ' is-active' : ''));
      pill.append(element('b', num), document.createTextNode(' ' + label));
      stepper.append(pill);
    });
    head.append(headLeft, stepper);
    panel.append(head);

    if (reviewing) {
      const reviewWrap = element('div', '', 'vida-review-body');
      showReview(reviewWrap);
      panel.append(reviewWrap);
    } else {
      const cols = element('div', '', 'vida-two-col');
      const leftCol = element('div', '', 'vida-col');
      leftCol.append(element('h3', 'Datos para cotizar'));
      const leftGrid = element('div', '', 'wizard-fields');
      const rightCol = element('div', '', 'vida-col vida-col-contact');
      rightCol.append(element('h3', 'Tus datos de contacto'));
      const rightGrid = element('div', '', 'wizard-fields');
      for (const f of sequence[stepIndex].fields) {
        (f.group === 'contact' ? rightGrid : leftGrid).append(makeFieldWrapper(f, false));
      }
      leftCol.append(leftGrid);
      rightCol.append(rightGrid);
      cols.append(leftCol, rightCol);
      panel.append(cols);
    }

    const actions = element('div', '', 'vida-sheet-actions');
    const backLink = element('button', reviewing ? '‹ Volver al paso 2' : '‹ Cambiar de seguro', 'vida-back-link');
    backLink.type = 'button';
    backLink.addEventListener('click', goBack);
    actions.append(backLink);
    if (reviewing) {
      const wa = element('a', 'Enviar solicitud de cotización →', 'vida-submit-btn');
      wa.href = send.href;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      actions.append(wa);
    } else {
      const sub = element('button', 'Revisar solicitud →', 'vida-submit-btn');
      sub.type = 'submit';
      actions.append(sub);
    }
    panel.append(actions);
    root.append(panel);
    content.append(root);
  }

  function renderPymes(sequence, reviewing) {
    const totalSteps = sequence.length + 1;
    const currentNum = reviewing ? totalSteps : stepIndex + 1;
    const curStep = reviewing ? {
      title: 'Revisa y envía',
      subtitle: 'Cotización Pymes y Comercio',
      heading: 'Verifica tus datos antes de enviar',
      tipTitle: 'Último paso',
      tipText: 'Al confirmar se abrirá WhatsApp con tu resumen.'
    } : sequence[stepIndex];

    const root = element('div', '', 'world-stage world-pymes');
    const topBack = element('button', '‹ Volver a Mundo Sky', 'world-pill-btn pymes-top-back');
    topBack.type = 'button';
    topBack.addEventListener('click', () => dialog.close());
    root.append(topBack);

    const card = element('div', '', 'pymes-shell');
    const sidebar = element('aside', '', 'pymes-sidebar');
    sidebar.append(element('small', flow.sidebarKicker, 'pymes-kicker'));
    const counter = element('div', '', 'pymes-counter');
    counter.append(element('strong', String(currentNum).padStart(2, '0')), element('span', 'DE ' + String(totalSteps).padStart(2, '0')));
    sidebar.append(counter);
    sidebar.append(element('h2', curStep.title), element('p', curStep.subtitle || '', 'pymes-sub'));

    const bars = element('div', '', 'pymes-bars');
    for (let i = 1; i <= totalSteps; i++) {
      bars.append(element('span', '', i <= currentNum ? 'is-on' : ''));
    }
    sidebar.append(bars);

    const tip = element('div', '', 'pymes-tip');
    tip.append(element('strong', curStep.tipTitle || 'Información'), element('span', curStep.tipText || ''));
    sidebar.append(tip);

    const main = element('div', '', 'pymes-main');
    main.append(element('h3', curStep.heading || curStep.title));
    if (reviewing) {
      showReview(main);
    } else {
      const grid = element('div', '', curStep.sumMoney ? 'wizard-fields pymes-grid-4' : 'wizard-fields pymes-grid-3');
      for (const f of curStep.fields) grid.append(makeFieldWrapper(f, curStep.sumMoney));
      main.append(grid);
      if (curStep.sumMoney) {
        const totalBox = element('div', '', 'pymes-total-bar');
        const left = element('div', '');
        left.append(element('strong', 'Valor total declarado (COP)'), element('small', 'El valor se actualiza con los montos que ingreses.'));
        const val = element('b', '$ 0');
        val.id = 'pymes-declared-total';
        totalBox.append(left, val);
        main.append(totalBox);
      }
    }

    const actions = element('div', '', 'pymes-actions');
    const prevBtn = element('button', stepIndex === 0 ? '← Volver a Mundo Sky' : '← Atrás', 'pymes-back-btn');
    prevBtn.type = 'button';
    prevBtn.addEventListener('click', goBack);
    actions.append(prevBtn);
    if (reviewing) {
      const wa = element('a', 'Enviar solicitud por WhatsApp →', 'pymes-next-btn');
      wa.href = send.href;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      actions.append(wa);
    } else {
      const nextBtn = element('button', stepIndex === sequence.length - 1 ? 'Revisar solicitud →' : 'Continuar →', 'pymes-next-btn');
      nextBtn.type = 'submit';
      actions.append(nextBtn);
    }
    main.append(actions);

    card.append(sidebar, main);
    root.append(card);
    content.append(root);
  }

  function renderConstruccion(sequence, choosing, reviewing) {
    const root = element('div', '', 'world-stage world-construccion');
    const brand = element('div', '', 'obra-brand');
    const logo = element('img');
    logo.src = 'assets/sky-logo.svg';
    logo.alt = 'Sky Insurance';
    brand.append(logo);
    root.append(brand);

    if (choosing) {
      const right = element('div', '', 'obra-hero-col');
      right.append(element('span', flow.heroKicker, 'obra-kicker'));
      const h2 = element('h2', '', 'obra-hero-title');
      h2.append(element('span', flow.heroTitle, 'obra-title-dark'), element('span', flow.heroAccent, 'obra-title-light'));
      right.append(h2, element('p', flow.heroSub, 'obra-hero-sub'));

      const grid = element('div', '', 'obra-cards');
      for (const option of flow.choices) {
        const card = element('button', '', 'obra-card obra-tone-' + (option.tone || 'blue'));
        card.type = 'button';
        const top = element('div', '', 'obra-card-top');
        const icon = element('span', '', 'obra-card-icon');
        icon.innerHTML = WORLD_ICONS[option.icon] || '';
        top.append(icon, element('small', option.kicker || 'OBRA'));
        const body = element('div', '', 'obra-card-body');
        body.append(element('strong', option.label), element('span', '→', 'obra-card-arrow'));
        card.append(top, body, element('p', option.description));
        card.addEventListener('click', () => selectBranch(option));
        grid.append(card);
      }
      right.append(grid);

      const helpBar = element('div', '', 'obra-help-bar');
      const helpTxt = element('div', '');
      helpTxt.append(element('strong', '¿No sabes cuál elegir?'), element('span', 'Envíanos tu contrato.'));
      const waBtn = element('a', 'WhatsApp ↗', 'obra-wa-pill');
      waBtn.href = 'https://wa.me/' + context.phone + '?text=' + encodeURIComponent('Hola, quiero asesoría para elegir una póliza de Obras Civiles y Construcción.');
      waBtn.target = '_blank';
      waBtn.rel = 'noopener noreferrer';
      helpBar.append(helpTxt, waBtn);
      right.append(helpBar);
      root.append(right);

      const foot = element('div', '', 'obra-footer');
      const backBtn = element('button', '‹ Volver a Mundo Sky', 'world-pill-btn');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () => dialog.close());
      foot.append(backBtn, element('span', flow.legalNote, 'obra-legal'));
      root.append(foot);
      content.append(root);
      return;
    }

    const panel = element('div', '', 'obra-panel');
    const pHead = element('div', '', 'obra-panel-head');
    const pLeft = element('div', '');
    pLeft.append(
      element('small', 'OBRAS CIVILES / ' + branch.label.toUpperCase(), 'obra-panel-kicker'),
      element('h2', reviewing ? 'Revisar y enviar' : sequence[stepIndex].title),
      element('p', reviewing ? 'Confirma la información de tu obra antes de enviar.' : (sequence[stepIndex].subtitle || ''))
    );
    const closeBtn = element('button', '×', 'obra-close-btn');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Cerrar');
    closeBtn.addEventListener('click', () => dialog.close());
    pHead.append(pLeft, closeBtn);
    panel.append(pHead);

    const stepper = element('div', '', 'obra-stepper');
    const stepLabels = [...sequence.map(s => s.title), 'Revisar y enviar'];
    stepLabels.forEach((lbl, idx) => {
      const isCur = (!reviewing && idx === stepIndex) || (reviewing && idx === sequence.length);
      const pill = element('span', '', 'obra-step-pill' + (isCur ? ' is-active' : ''));
      pill.append(element('b', String(idx + 1)), document.createTextNode(' ' + lbl));
      stepper.append(pill);
    });
    panel.append(stepper);

    const body = element('div', '', 'obra-panel-body');
    if (reviewing) {
      showReview(body);
    } else {
      const cur = sequence[stepIndex];
      if (stepIndex === 0 && flow.choices) {
        const sw = element('div', '', 'obra-policy-switch');
        sw.append(element('strong', 'Tipo de póliza', 'obra-subhead'));
        const swGrid = element('div', '', 'obra-policy-grid');
        for (const opt of flow.choices) {
          const btn = element('button', '', 'obra-policy-opt' + (opt === branch ? ' is-active' : ''));
          btn.type = 'button';
          btn.append(element('span', '', 'obra-policy-dot'), document.createTextNode(opt.label));
          btn.addEventListener('click', () => {
            if (opt !== branch) { branch = opt; values = {}; render(); }
          });
          swGrid.append(btn);
        }
        sw.append(swGrid);
        body.append(sw);
      }
      const grid = element('div', '', 'wizard-fields');
      for (const f of cur.fields) grid.append(makeFieldWrapper(f, false));
      body.append(grid);
      if (cur.infoBanner) body.append(element('div', cur.infoBanner, 'obra-info-banner'));
      if (cur.documents) {
        const docBox = element('div', '', 'obra-docs');
        docBox.append(element('strong', 'Documentos sugeridos para agilizar tu cotización:'));
        const ul = element('div', '', 'obra-doc-list');
        for (const doc of cur.documents) ul.append(element('span', doc));
        docBox.append(ul, element('small', 'Puedes compartirlos con tu asesor por WhatsApp al enviar.'));
        body.append(docBox);
      }
    }
    panel.append(body);

    const actions = element('div', '', 'obra-panel-actions');
    const backBtn = element('button', '‹ Atrás', 'obra-back-btn');
    backBtn.type = 'button';
    backBtn.addEventListener('click', goBack);
    actions.append(backBtn);
    if (reviewing) {
      const wa = element('a', 'Enviar solicitud por WhatsApp →', 'obra-next-btn');
      wa.href = send.href;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      actions.append(wa);
    } else {
      const nextBtn = element('button', stepIndex === sequence.length - 1 ? 'Revisar solicitud →' : 'Continuar →', 'obra-next-btn');
      nextBtn.type = 'submit';
      actions.append(nextBtn);
    }
    panel.append(actions);
    root.append(panel);
    content.append(root);
  }

  function renderTransporte(sequence, choosing, reviewing) {
    const root = element('div', '', 'world-stage world-transporte');
    const topBack = element('button', choosing ? '‹ Volver a Mundo Sky' : '‹ Volver a Logística', 'trans-top-back');
    topBack.type = 'button';
    topBack.addEventListener('click', () => choosing ? dialog.close() : goBack());
    root.append(topBack);

    const stack = element('div', '', 'trans-stack');

    // Stepper card
    const stepperCard = element('div', '', 'trans-card trans-stepper-card');
    const stepLabels = choosing
      ? ['Tu empresa', 'Tu carga', 'Seguridad', 'Tus datos', 'Revisa y envía']
      : [...sequence.map(s => s.shortTitle || s.title), 'Revisa y envía'];
    const activeIdx = choosing ? 0 : (reviewing ? sequence.length : stepIndex);

    const sHead = element('div', '', 'trans-stepper-head');
    sHead.append(
      element('strong', flow.headerKicker),
      element('span', 'Paso ' + (activeIdx + 1) + ' de ' + stepLabels.length)
    );
    const sRow = element('div', '', 'trans-stepper-row');
    stepLabels.forEach((lbl, idx) => {
      const item = element('div', '', 'trans-step' + (idx === activeIdx ? ' is-active' : idx < activeIdx ? ' is-done' : ''));
      const dot = element('span', idx < activeIdx ? '✓' : String(idx + 1), 'trans-step-dot');
      item.append(dot, element('small', lbl));
      sRow.append(item);
    });
    stepperCard.append(sHead, sRow);
    stack.append(stepperCard);

    // Main card
    const mainCard = element('div', '', 'trans-card trans-main-card');
    if (choosing) {
      mainCard.append(element('h2', flow.chooserHeading));
      const list = element('div', '', 'trans-choice-list');
      for (const option of flow.choices) {
        const btn = element('button', '', 'trans-choice');
        btn.type = 'button';
        const copy = element('div', '');
        copy.append(element('strong', option.label), element('span', option.description));
        btn.append(copy, element('span', '', 'trans-radio-dot'));
        btn.addEventListener('click', () => selectBranch(option));
        list.append(btn);
      }
      mainCard.append(list);
    } else if (reviewing) {
      mainCard.append(element('h2', 'Revisa y envía'));
      showReview(mainCard);
      const actions = element('div', '', 'trans-actions');
      const prevBtn = element('button', 'Atrás', 'trans-back-btn');
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', goBack);
      const wa = element('a', 'Enviar por WhatsApp ↗', 'trans-next-btn');
      wa.href = send.href;
      wa.target = '_blank';
      wa.rel = 'noopener noreferrer';
      actions.append(prevBtn, wa);
      mainCard.append(actions);
    } else {
      const cur = sequence[stepIndex];
      mainCard.append(element('h2', cur.title));
      const grid = element('div', '', 'wizard-fields trans-fields');
      for (const f of cur.fields) grid.append(makeFieldWrapper(f, false));
      mainCard.append(grid);
      const actions = element('div', '', 'trans-actions');
      const prevBtn = element('button', 'Atrás', 'trans-back-btn');
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', goBack);
      const nextBtn = element('button', stepIndex === sequence.length - 1 ? 'Revisar solicitud' : 'Continuar', 'trans-next-btn');
      nextBtn.type = 'submit';
      actions.append(prevBtn, nextBtn);
      mainCard.append(actions);
    }

    stack.append(mainCard);
    root.append(stack);
    content.append(root);
  }

  function renderVehiculo(sequence, reviewing) {
    const root = element('div', '', 'world-stage world-vehiculo');

    // Top bar matching Drive mockup
    const top = element('div', '', 'veh-topbar');
    const backPill = element('button', '‹ Volver a Vehículos', 'world-pill-btn');
    backPill.type = 'button';
    function exitVehicle(destination) {
      dialog.close();
      document.dispatchEvent(new CustomEvent('sky:vehicle-exit', {detail: destination}));
    }
    backPill.addEventListener('click', () => exitVehicle('vehicles'));
    const banner = element('div', '', 'veh-banner');
    banner.append(
      element('strong', 'PROTEGEMOS LO QUE MÁS IMPORTA'),
      element('span', 'Explora y encuentra la protección que necesitas.')
    );
    const logo = element('img', '', 'veh-logo');
    logo.src = 'assets/sky-logo.svg';
    logo.alt = 'Sky Insurance';
    top.append(backPill, banner, logo);
    root.append(top);

    const layout = element('div', '', 'veh-layout' + ((stepIndex > 0 || reviewing) ? ' is-step-compact' : ''));

    // Far-left sidebar ("Pólizas de seguros" with Vehículos active, matching Drive mockup)
    const sidebar = element('aside', '', 'veh-sidebar');
    sidebar.append(element('div', 'Pólizas de seguros', 'veh-sidebar-title'));
    const navList = element('div', '', 'veh-sidebar-list');
    [
      ['empresa', 'i-building', 'Empresarial'],
      ['hogar', 'i-house', 'Hogar'],
      ['construccion', 'i-hard-hat', 'Construcción'],
      ['vehiculos', 'i-car', 'Vehículos'],
      ['transporte', 'i-truck', 'Transporte'],
      ['responsabilidad', 'i-shield', 'Responsabilidad civil'],
      ['vida', 'i-heart', 'Vida y Salud'],
      ['pymes', 'i-building', 'Pymes']
    ].forEach(([zoneKey, iconId, label]) => {
      const btn = element('button', '', 'veh-nav-item' + (zoneKey === 'vehiculos' ? ' is-active' : ''));
      btn.type = 'button';
      btn.innerHTML = `<svg class="ui-icon" aria-hidden="true"><use href="#${iconId}"/></svg><span>${label}</span><b>›</b>`;
      btn.addEventListener('click', () => {
        dialog.close();
        if (zoneKey !== 'vehiculos') {
          const triggerEl = document.querySelector(`.world-menu-list [data-zone="${zoneKey}"]`);
          if (triggerEl) triggerEl.click();
        }
      });
      navList.append(btn);
    });
    sidebar.append(navList);

    const advisorBtn = element('a', 'Habla con un asesor ›', 'veh-advisor-btn');
    advisorBtn.href = 'https://wa.me/' + context.phone + '?text=' + encodeURIComponent('Hola, quiero asesoría para cotizar un seguro de ' + flow.title + '.');
    advisorBtn.target = '_blank';
    advisorBtn.rel = 'noopener noreferrer';

    const leftRail = element('div', '', 'veh-left-rail');
    leftRail.append(sidebar, advisorBtn);

    // Center-left column: glowing circular platform + vehicle PNG
    const showcase = element('div', '', 'veh-showcase');
    showcase.append(element('div', flow.badgeTop || flow.title.toUpperCase(), 'veh-badge-top'));
    const stage = element('div', '', 'veh-pedestal-wrap');
    const aura = element('div', '', 'veh-aura');
    const pedestal = element('div', '', 'veh-pedestal');
    const imgWrap = element('div', '', 'veh-art-wrap' + (flow.vehicleCover ? ' is-cover' : ''));
    const img = element('img', '', 'veh-art');
    img.src = flow.vehicleImg;
    img.alt = flow.title;
    imgWrap.append(img);
    const badgeBottom = element('div', flow.badgeBottom || 'Protección Sky', 'veh-badge-bottom');
    stage.append(aura, pedestal, imgWrap, badgeBottom);
    showcase.append(stage);

    // Right column: frosted-glass quote card
    const card = element('div', '', 'veh-card');
    const closeBtn = element('button', '×', 'veh-close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Cerrar cotización');
    closeBtn.addEventListener('click', () => dialog.close());
    card.append(closeBtn);

    const cur = reviewing ? null : sequence[stepIndex];
    const head = element('div', '', 'veh-card-head' + (reviewing ? ' is-review' : ''));
    if (reviewing) {
      head.append(element('small', 'BORRADOR PREPARADO', 'veh-review-kicker'));
    } else {
      head.append(
        element('h2', cur.heroTitle || flow.title),
        element('p', cur.heroSubtitle || 'Comienza tu cotización.')
      );
    }
    card.append(head);

    // 3-step circular stepper
    const stepper = element('div', '', 'veh-stepper');
    sequence.forEach((s, idx) => {
      const done = reviewing || idx < stepIndex;
      const active = !reviewing && idx === stepIndex;
      const item = element('div', '', 'veh-step' + (active ? ' is-active' : done ? ' is-done' : ''));
      const dot = element('span', '', 'veh-step-dot');
      if (done) dot.innerHTML = WORLD_ICONS.check;
      else dot.textContent = String(idx + 1);
      item.append(dot, element('small', s.shortLabel || s.title));
      stepper.append(item);
    });
    card.append(stepper);

    const body = element('div', '', 'veh-card-body');
    if (reviewing) {
      const details = rows();
      if (context.insurer) details.unshift(['Aseguradora de preferencia', context.insurer]);
      const docNames = Object.entries(attachedDocs).filter(([, name]) => name).map(([, name]) => name);
      if (docNames.length) details.push(['Documentos listos para compartir', docNames.join(', ')]);
      send.href = buildWhatsappUrl(details);

      const doneBox = element('div', '', 'veh-sent-box');
      const emblem = element('span', '', 'veh-review-emblem');
      emblem.innerHTML = WORLD_ICONS.check;
      doneBox.append(
        emblem,
        element('h2', '¡Tu borrador está listo!', 'veh-sent-title'),
        element('p', 'Confirma el envío en WhatsApp para que nuestro equipo gestione tu cotización y te presente las opciones disponibles.', 'veh-sent-sub')
      );

      const refCard = element('div', '', 'veh-ref-card');
      const refLeft = element('div', '');
      refLeft.append(
        element('small', 'Referencia visual de ejemplo'),
        element('strong', flow.sampleRef || 'SKY-000123')
      );
      refCard.append(refLeft, element('span', 'Ejemplo visual', 'veh-ref-tag'));
      doneBox.append(refCard);

      const summaryWrap = element('details', '', 'veh-summary-details');
      summaryWrap.append(element('summary', 'Ver resumen de datos y enlace de WhatsApp'));
      const list = element('dl', '', 'wizard-summary');
      for (const [label, value] of details) list.append(element('dt', label), element('dd', value));
      summaryWrap.append(list);
      if (flow.documentHint) summaryWrap.append(element('p', flow.documentHint, 'wizard-hint'));
      doneBox.append(summaryWrap);

      body.append(doneBox);
    } else {
      if (cur.sectionTitle) body.append(element('h3', cur.sectionTitle, 'veh-section-title'));
      const grid = element('div', '', 'wizard-fields veh-fields');
      for (const f of cur.fields) grid.append(makeFieldWrapper(f, false));
      body.append(grid);
      if (cur.docs) {
        const docs = element('div', '', 'veh-docs');
        for (const doc of cur.docs) {
          if (doc.when && values[doc.when[0]] !== doc.when[1]) {
            delete attachedDocs[doc.key];
            continue;
          }
          const row = element('div', '', 'veh-doc-row');
          const txt = element('div', '');
          txt.append(element('strong', doc.title), element('small', attachedDocs[doc.key] ? `Seleccionado: ${attachedDocs[doc.key]}` : doc.sub));
          const actionsWrap = element('div', '', 'veh-doc-actions');
          const attachLbl = element('label', attachedDocs[doc.key] ? 'Cambiar' : 'Adjuntar +', 'veh-doc-tag');
          const fileInp = element('input');
          fileInp.type = 'file';
          fileInp.accept = 'image/*,.pdf';
          fileInp.hidden = true;
          const removeBtn = element('button', '×', 'veh-doc-remove');
          removeBtn.type = 'button';
          removeBtn.hidden = !attachedDocs[doc.key];
          removeBtn.setAttribute('aria-label', 'Quitar ' + doc.title);
          removeBtn.addEventListener('click', () => {
            delete attachedDocs[doc.key];
            fileInp.value = '';
            txt.querySelector('small').textContent = doc.sub;
            attachLbl.firstChild.textContent = 'Adjuntar +';
            removeBtn.hidden = true;
          });
          fileInp.addEventListener('change', e => {
            const f = e.target.files?.[0];
            if (f) {
              attachedDocs[doc.key] = f.name;
              txt.querySelector('small').textContent = `Seleccionado: ${f.name}`;
              attachLbl.firstChild.textContent = 'Cambiar';
              removeBtn.hidden = false;
            }
          });
          attachLbl.append(fileInp);
          actionsWrap.append(attachLbl, removeBtn);
          row.append(txt, actionsWrap);
          docs.append(row);
        }
        body.append(docs);
      }
    }
    card.append(body);

    const actions = element('div', '', 'veh-actions' + (reviewing ? ' is-sent' : ''));
    if (reviewing) {
      const btnRow = element('div', '', 'veh-sent-btns');
      const waBtn = element('a', 'Abrir borrador en WhatsApp ↗', 'veh-next-btn');
      waBtn.href = send.href;
      waBtn.target = '_blank';
      waBtn.rel = 'noopener noreferrer';
      const toCity = element('button', 'Volver a Mundo Sky', 'veh-back-btn');
      toCity.type = 'button';
      toCity.addEventListener('click', () => exitVehicle('city'));
      btnRow.append(waBtn, toCity);
      const another = element('button', 'Cotizar otro seguro →', 'veh-wa-reopen');
      another.type = 'button';
      another.addEventListener('click', () => exitVehicle('vehicles'));
      const editLink = element('button', '‹ Volver y editar datos', 'veh-edit-link');
      editLink.type = 'button';
      editLink.addEventListener('click', goBack);
      const footLinks = element('div', '', 'veh-sent-links');
      footLinks.append(editLink, another);
      actions.append(btnRow, footLinks);
    } else {
      const prevBtn = element('button', stepIndex === 0 ? '‹ Volver' : '‹ Atrás', 'veh-back-btn');
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', goBack);
      const nextBtn = element('button', cur.nextLabel || 'Continuar →', 'veh-next-btn');
      nextBtn.type = 'submit';
      actions.append(prevBtn, nextBtn);
    }
    card.append(actions);

    layout.append(leftRail, showcase, card);
    root.append(layout);
    content.append(root);
  }

  function render() {
    const sequence = steps();
    const choosing = stepIndex === -1;
    const reviewing = !choosing && stepIndex === sequence.length;
    const isWorld = Boolean(flow.world);

    if (isWorld) {
      dialog.dataset.world = flow.world;
      dialog.style.setProperty('--world-bg', `url("${flow.bg}")`);
    } else {
      delete dialog.dataset.world;
      dialog.style.removeProperty('--world-bg');
    }

    title.textContent = choosing ? flow.title : reviewing ? 'Revisa tu solicitud' : sequence[stepIndex].title;
    const offset = flow.countChoice ? 1 : 0;
    progress.textContent = choosing ? 'Elige qué quieres cotizar' : (branch?.label || flow.title) + ' · Paso ' + (stepIndex + offset + 1) + ' de ' + (sequence.length + offset + 1);
    content.replaceChildren();
    send.hidden = !reviewing;
    next.hidden = choosing || reviewing;
    next.textContent = stepIndex === sequence.length - 1 ? 'Revisar solicitud →' : 'Continuar →';
    back.hidden = choosing && !previousFlow;
    back.textContent = stepIndex <= 0 && !flow.choices ? 'Cerrar' : '← Volver';

    if (isWorld) {
      if (flow.world === 'vida-salud') renderVidaSalud(sequence, choosing, reviewing);
      else if (flow.world === 'pymes') renderPymes(sequence, reviewing);
      else if (flow.world === 'construccion') renderConstruccion(sequence, choosing, reviewing);
      else if (flow.world === 'transporte') renderTransporte(sequence, choosing, reviewing);
      else if (flow.world === 'vehiculo') renderVehiculo(sequence, reviewing);
      if (!choosing && !reviewing) updateConditions();
      dialog.scrollTop = 0;
      const focusTarget = content.querySelector('.veh-card input:not([type="hidden"]), .veh-card select, .veh-sent-title, h2');
      if (focusTarget) {
        if (!focusTarget.matches('input,select,textarea,button,a')) focusTarget.tabIndex = -1;
        focusTarget.focus({ preventScroll: true });
      }
      return;
    }

    if (choosing) {
      const choices = element('div', '', 'wizard-choices');
      for (const option of flow.choices) {
        const button = element('button', '', 'wizard-choice');
        button.type = 'button';
        button.append(element('strong', option.label), element('span', option.description));
        button.addEventListener('click', () => selectBranch(option));
        choices.append(button);
      }
      content.append(choices);
    } else if (reviewing) {
      showReview();
    } else {
      const grid = element('div', '', 'wizard-fields');
      for (const field of sequence[stepIndex].fields) grid.append(makeFieldWrapper(field, false));
      content.append(grid);
      updateConditions();
    }
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  form.noValidate = true;
  form.addEventListener('change', event => {
    if (event.target.matches('input, select, textarea')) event.target.setCustomValidity('');
    if (event.target.closest('[data-field="idType"]') && event.target.value !== 'NIT') {
      delete attachedDocs.doc_camara;
    }
    if (steps()[stepIndex]) updateConditions();
  });
  form.addEventListener('input', event => {
    if (event.target.matches('input, select, textarea')) event.target.setCustomValidity('');
    updatePymesTotal();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const seq = steps();
    if (!seq[stepIndex]) return;
    if (!validateActiveStepSpanish()) return;
    save();
    if (values.idType !== 'NIT') delete attachedDocs.doc_camara;
    stepIndex++;
    if (flow.world === 'vehiculo' && stepIndex === seq.length) {
      const details = rows();
      if (context.insurer) details.unshift(['Aseguradora de preferencia', context.insurer]);
      const docNames = Object.entries(attachedDocs).filter(([, name]) => name).map(([, name]) => name);
      if (docNames.length) details.push(['Documentos listos para compartir', docNames.join(', ')]);
      const waUrl = buildWhatsappUrl(details);
      send.href = waUrl;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
    render();
  });
  back.addEventListener('click', goBack);
  dialog.querySelector('[data-wizard-close]').addEventListener('click', () => dialog.close());
  function setBackgroundInert(state) {
    ['#app-main', '#world-header', '#world-footer'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.inert = state;
    });
  }
  dialog.addEventListener('close', () => {
    setBackgroundInert(false);
    if (trigger?.isConnected) trigger.focus();
    content.replaceChildren();
    send.removeAttribute('href');
    delete dialog.dataset.world;
    dialog.style.removeProperty('--world-bg');
    values = {};
    attachedDocs = {};
  });

  window.SkyQuotes = {
    has: key => Object.hasOwn(flows, key),
    open(key, options) {
      flow = flows[key];
      if (!flow || dialog.open) return;
      trigger = document.activeElement;
      context = options;
      values = {};
      attachedDocs = {};
      branch = null;
      previousFlow = null;
      stepIndex = flow.choices ? -1 : 0;
      setBackgroundInert(true);
      dialog.showModal();
      render();
    }
  };
})();
