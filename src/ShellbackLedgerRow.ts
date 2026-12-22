import { css, html, LitElement, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import {
  ShellbackAtom,
  ShellbackAtomCommitDetail,
  ShellbackAtomDragStartDetail,
} from './ShellbackAtom.js';
import './shellback-atom.js';

export type ShellbackLedgerLanguage = 'snapscript' | 'logo' | 'sexpr';
export type ShellbackLedgerWordTarget = 'none' | 'compatible' | 'incompatible';
export type ShellbackLedgerNodeKind =
  'define' | 'repeat' | 'forward' | 'turn-right' | 'pen-state' | 'say' | 'call';

export interface ShellbackLedgerRowNode {
  id: string;
  kind: ShellbackLedgerNodeKind;
  fields: Record<string, string>;
  depth?: number;
}

export interface ShellbackLedgerRowAtomCommitDetail extends ShellbackAtomCommitDetail {
  nodeId: string;
  field: string;
}

export interface ShellbackLedgerRowWordDragDetail extends ShellbackAtomDragStartDetail {
  nodeId: string;
  field: string;
}

export interface ShellbackLedgerRowLineDragDetail {
  nodeId: string;
  clientX: number;
  clientY: number;
}

const rowStyles = css`
  shellback-ledger-row {
    position: relative;
    display: grid;
    grid-template-columns: 3.25rem minmax(0, 1fr);
    align-items: center;
    min-height: 3.5rem;
    border-bottom: 1px solid var(--shellback-color-border-subtle, #ddd1bf);
    color: var(--shellback-color-ink, #231f1b);
    background: var(--shellback-color-canvas, #fbf8f1);
    outline: 0;
  }

  shellback-ledger-row:nth-child(even) {
    background: var(--shellback-color-surface-muted, #f2ece0);
  }

  shellback-ledger-row:hover {
    background: var(--shellback-color-hover, #fff8ea);
  }

  shellback-ledger-row[selected] {
    background: var(--shellback-color-selection, #eef4ef);
    box-shadow: inset 0 0 0 2px var(--shellback-color-selection-border, #1f5c52);
  }

  shellback-ledger-row:focus-visible {
    z-index: 2;
    outline: 3px solid var(--shellback-color-focus, #1f5c52);
    outline-offset: -3px;
  }

  shellback-ledger-row[selected] .ledger-word {
    border-color: var(--shellback-color-border, #6e7f79);
    background: var(--shellback-color-surface-raised, #fffdf7);
  }

  .ledger-gutter {
    align-self: stretch;
    display: flex;
    min-width: 3.25rem;
    min-height: 2.75rem;
    align-items: center;
    justify-content: end;
    box-sizing: border-box;
    border: 0;
    border-right: 1px solid var(--shellback-color-border-subtle, #d2c6b4);
    padding: 0 0.65rem 0 0.35rem;
    color: var(--shellback-color-ink-muted, #756c60);
    background: var(--shellback-color-surface-muted, #e9e2d2);
    font:
      0.7rem/1 ui-monospace,
      SFMono-Regular,
      Consolas,
      monospace;
    cursor: grab;
    touch-action: none;
  }

  .ledger-gutter:focus-visible {
    outline: 3px solid var(--shellback-color-focus, #1f5c52);
    outline-offset: -3px;
  }

  .ledger-gutter:disabled {
    color: var(--shellback-color-disabled, GrayText);
    background: var(--shellback-color-disabled-surface, #e9e2d2);
    cursor: default;
  }

  .row-expression {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    min-width: 0;
    padding: 0.35rem 1rem 0.35rem 0.25rem;
  }

  .row-expression shellback-atom {
    transform: translateY(calc((1.1rem + 0.35rem) / 2));
  }

  shellback-ledger-row[data-word-target='compatible'] shellback-atom {
    filter: drop-shadow(0 0 0.25rem var(--shellback-color-drop-valid, #1f5c52));
  }

  shellback-ledger-row[data-word-target='incompatible'] shellback-atom {
    filter: drop-shadow(
      0 0 0.25rem var(--shellback-color-drop-invalid, #9e352e)
    );
  }

  shellback-ledger-row[data-rail='procedure'] {
    --rail-color: var(--shellback-color-procedure, #6e3b52);
  }

  shellback-ledger-row[data-rail='control'] {
    --rail-color: var(--shellback-color-control, #6e3b52);
  }

  shellback-ledger-row[data-rail='command'] {
    --rail-color: var(--shellback-color-command, #6e3b52);
  }

  .keyword,
  .suffix,
  .punctuation {
    flex: 0 0 auto;
    font:
      500 1rem/1.25 ui-monospace,
      SFMono-Regular,
      Consolas,
      monospace;
  }

  .keyword {
    color: var(--rail-color, #6e3b52);
  }

  .ledger-word {
    display: inline-flex;
    min-width: 2.75rem;
    min-height: 2.75rem;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    border: 1px solid transparent;
    border-radius: 0.25rem;
    padding: 0 0.15rem;
    color: inherit;
    background: transparent;
    font:
      500 1rem/1.25 ui-monospace,
      SFMono-Regular,
      Consolas,
      monospace;
    cursor: grab;
    touch-action: none;
  }

  .ledger-word:focus-visible {
    outline: 3px solid var(--shellback-color-focus, #1f5c52);
    outline-offset: 1px;
  }

  .ledger-word.keyword {
    color: var(--rail-color, #6e3b52);
    font-weight: 700;
  }

  .ledger-word.suffix {
    color: var(--shellback-color-ink-muted, #756c60);
    font-weight: 500;
  }

  .suffix,
  .punctuation {
    color: var(--shellback-color-ink-muted, #756c60);
    font-weight: 500;
  }

  .word-target-label {
    position: absolute;
    z-index: 5;
    top: 0.25rem;
    right: 0.75rem;
    border: 1px solid currentColor;
    border-radius: 999px;
    padding: 0.1rem 0.4rem;
    color: var(--shellback-color-drop-invalid, #9e352e);
    background: var(--shellback-color-danger-surface, #fffdf7);
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  shellback-ledger-row[data-word-target='compatible'] .word-target-label {
    color: var(--shellback-color-drop-valid, #1f5c52);
    background: var(--shellback-color-success-surface, #fffdf7);
  }

  @media (forced-colors: active) {
    shellback-ledger-row[selected],
    shellback-ledger-row:focus-visible,
    shellback-ledger-row[data-word-target='compatible'],
    shellback-ledger-row[data-word-target='incompatible'] {
      outline: 2px solid Highlight;
    }
  }
`;

export class ShellbackLedgerRow extends LitElement {
  static styles = rowStyles;

  @property({ type: Object })
  node: ShellbackLedgerRowNode = {
    id: '',
    kind: 'say',
    fields: { text: '' },
    depth: 0,
  };

  @property({ type: String })
  language: ShellbackLedgerLanguage = 'snapscript';

  @property({ type: Number })
  depth = 0;

  @property({ type: Number, attribute: 'line-number' })
  lineNumber = 1;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  @property({ type: String, attribute: 'word-target', reflect: true })
  wordTarget: ShellbackLedgerWordTarget = 'none';

  private pointerDrag:
    | {
        type: 'line' | 'word';
        pointerId: number;
        startX: number;
        startY: number;
        started: boolean;
        field?: string;
        word?: string;
      }
    | undefined;

  protected createRenderRoot(): HTMLElement {
    return this;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('click', this.handleClick);
    this.addEventListener('keydown', this.handleKeydown);
    this.addEventListener('pointerdown', this.handleRowPointerDown);
    this.addEventListener('shellback-atom-commit', this.handleAtomCommit);
    this.addEventListener(
      'shellback-atom-drag-start',
      this.handleAtomDragStart,
    );
  }

  disconnectedCallback(): void {
    this.removePointerListeners();
    this.removeEventListener('click', this.handleClick);
    this.removeEventListener('keydown', this.handleKeydown);
    this.removeEventListener('pointerdown', this.handleRowPointerDown);
    this.removeEventListener('shellback-atom-commit', this.handleAtomCommit);
    this.removeEventListener(
      'shellback-atom-drag-start',
      this.handleAtomDragStart,
    );
    super.disconnectedCallback();
  }

  protected updated(): void {
    this.setAttribute('role', 'treeitem');
    this.tabIndex = 0;
    this.dataset.nodeId = this.node.id;
    this.dataset.wordTarget = this.wordTarget;
    this.dataset.rail = this.rail;
    this.dataset.container = String(
      this.node.kind === 'define' || this.node.kind === 'repeat',
    );
    this.setAttribute('aria-level', String(this.depth + 1));
    this.setAttribute('aria-posinset', String(this.lineNumber));
    this.setAttribute('aria-selected', String(this.selected));
    this.setAttribute('aria-label', this.speakable);
  }

  private get rail(): string {
    if (this.node.kind === 'define') return 'procedure';
    if (this.node.kind === 'repeat') return 'control';
    return 'command';
  }

  private get speakable(): string {
    switch (this.node.kind) {
      case 'define':
        return `to ${this.node.fields.name}`;
      case 'repeat':
        return `repeat ${this.node.fields.count}`;
      case 'forward':
        return `move ${this.node.fields.amount} steps`;
      case 'turn-right':
        return `right ${this.node.fields.angle} degrees`;
      case 'pen-state':
        return `pen ${this.node.fields.state}`;
      case 'say':
        return `say text ${this.node.fields.text} end text`;
      case 'call':
        return `${this.node.fields.name} of ${this.node.fields.argument}`;
      default:
        return '';
    }
  }

  private atom(
    field: string,
    label: string,
    kind: 'number' | 'identifier' | 'text',
  ): TemplateResult {
    return html`
      <shellback-atom
        data-field=${field}
        label=${label}
        kind=${kind}
        .value=${this.node.fields[field] ?? ''}
        ?readonly=${this.readonly}
      ></shellback-atom>
    `;
  }

  private word(
    field: string,
    value: string,
    className: 'keyword' | 'suffix',
  ): TemplateResult {
    return html`
      <button
        class=${`ledger-word ${className}`}
        type="button"
        data-word-field=${field}
        data-word=${value}
        aria-label=${`Drag word ${value}`}
        ?disabled=${this.readonly}
        @pointerdown=${(event: PointerEvent) =>
          this.startWordPointerDrag(event, field, value)}
        @keydown=${(event: KeyboardEvent) =>
          this.handleWordKeydown(event, field, value)}
      >
        ${value}
      </button>
    `;
  }

  private words(
    field: string,
    phrase: string,
    className: 'keyword' | 'suffix',
  ): TemplateResult[] {
    return phrase
      .split(/\s+/)
      .filter(Boolean)
      .map((value, index) => this.word(`${field}-${index}`, value, className));
  }

  private renderExpression(): TemplateResult {
    switch (this.node.kind) {
      case 'define':
        if (this.language === 'sexpr') {
          return html`<span class="punctuation">(</span
            >${this.word('verb', 'define', 'keyword')}${this.atom(
              'name',
              'Procedure name',
              'identifier',
            )}`;
        }
        return html`${this.word('verb', 'to', 'keyword')}${this.atom(
          'name',
          'Procedure name',
          'identifier',
        )}`;
      case 'repeat':
        if (this.language === 'logo') {
          return html`${this.word('verb', 'repeat', 'keyword')}${this.atom(
              'count',
              'Repeat count',
              'number',
            )}<span class="punctuation">[</span>`;
        }
        if (this.language === 'sexpr') {
          return html`<span class="punctuation">(</span
            >${this.word('verb', 'repeat', 'keyword')}${this.atom(
              'count',
              'Repeat count',
              'number',
            )}`;
        }
        return html`${this.word('verb', 'repeat', 'keyword')}${this.atom(
          'count',
          'Repeat count',
          'number',
        )}`;
      case 'forward': {
        let keyword = 'move';
        if (this.language === 'logo') keyword = 'fd';
        if (this.language === 'sexpr') keyword = 'forward';
        return html`${
          this.language === 'sexpr'
            ? html`<span class="punctuation">(</span>`
            : ''
        }${this.word('verb', keyword, 'keyword')}${this.atom(
          'amount',
          'Forward amount',
          'text',
        )}${
          this.language === 'snapscript'
            ? this.word('unit', 'steps', 'suffix')
            : ''
        }`;
      }
      case 'turn-right': {
        let keyword = 'right';
        if (this.language === 'logo') keyword = 'rt';
        return html`${
          this.language === 'sexpr'
            ? html`<span class="punctuation">(</span>`
            : ''
        }${this.word('verb', keyword, 'keyword')}${this.atom(
          'angle',
          'Turn angle',
          'number',
        )}${
          this.language === 'snapscript'
            ? this.word('unit', 'degrees', 'suffix')
            : ''
        }`;
      }
      case 'pen-state':
        return html`${this.word('verb', 'pen', 'keyword')}${this.atom(
          'state',
          'Pen state',
          'identifier',
        )}`;
      case 'say': {
        if (this.language === 'snapscript') {
          return html`${this.word('verb', 'say', 'keyword')}${this.words(
            'text-open',
            'text',
            'suffix',
          )}${this.atom('text', 'Message', 'text')}${this.words(
            'text-close',
            'end text',
            'suffix',
          )}`;
        }
        return html`${
          this.language === 'sexpr'
            ? html`<span class="punctuation">(</span>`
            : ''
        }${this.word(
          'verb',
          this.language === 'logo' ? 'print' : 'say',
          'keyword',
        )}${this.atom('text', 'Message', 'text')}`;
      }
      case 'call': {
        if (this.language === 'snapscript') {
          return html`${this.atom(
            'name',
            'Procedure name',
            'identifier',
          )}${this.word('connector', 'of', 'suffix')}${this.atom(
            'argument',
            'Procedure argument',
            'text',
          )}`;
        }
        return html`<span class="punctuation">(</span
          >${this.atom('name', 'Procedure name', 'identifier')}${this.atom(
            'argument',
            'Procedure argument',
            'text',
          )}`;
      }
      default:
        return html``;
    }
  }

  private dispatchRowEvent<T>(name: string, detail: T): void {
    const EventConstructor =
      this.ownerDocument.defaultView?.CustomEvent ?? CustomEvent;
    this.dispatchEvent(
      new EventConstructor<T>(name, {
        bubbles: true,
        composed: true,
        detail,
      }),
    );
  }

  private startPointerDrag(
    event: PointerEvent,
    type: 'line' | 'word',
    field?: string,
    word?: string,
  ): void {
    if (this.readonly || event.button !== 0) return;
    this.pointerDrag = {
      type,
      field,
      word,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      started: false,
    };
    this.dataset.dragKind = type;
    const view = this.ownerDocument.defaultView;
    view?.addEventListener('pointermove', this.handlePointerMove);
    view?.addEventListener('pointerup', this.handlePointerUp);
    view?.addEventListener('pointercancel', this.handlePointerUp);
  }

  private startWordPointerDrag(
    event: PointerEvent,
    field: string,
    word: string,
  ): void {
    this.startPointerDrag(event, 'word', field, word);
  }

  private startLinePointerDrag = (event: PointerEvent): void => {
    this.startPointerDrag(event, 'line');
  };

  private handlePointerMove = (event: PointerEvent): void => {
    const drag = this.pointerDrag;
    if (!drag || drag.started || event.pointerId !== drag.pointerId) return;
    if (
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 6
    ) {
      return;
    }
    drag.started = true;
    if (drag.type === 'line') {
      this.dispatchRowEvent<ShellbackLedgerRowLineDragDetail>(
        'shellback-ledger-row-line-drag-start',
        {
          nodeId: this.node.id,
          clientX: event.clientX,
          clientY: event.clientY,
        },
      );
      return;
    }
    this.dispatchRowEvent<ShellbackLedgerRowWordDragDetail>(
      'shellback-ledger-row-word-drag-start',
      {
        nodeId: this.node.id,
        field: drag.field ?? '',
        label: drag.word ?? '',
        kind: 'text',
        value: drag.word ?? '',
        clientX: event.clientX,
        clientY: event.clientY,
      },
    );
  };

  private handlePointerUp = (event: PointerEvent): void => {
    if (event.pointerId !== this.pointerDrag?.pointerId) return;
    this.removePointerListeners();
  };

  private removePointerListeners(): void {
    const view = this.ownerDocument.defaultView;
    view?.removeEventListener('pointermove', this.handlePointerMove);
    view?.removeEventListener('pointerup', this.handlePointerUp);
    view?.removeEventListener('pointercancel', this.handlePointerUp);
    this.pointerDrag = undefined;
    delete this.dataset.dragKind;
  }

  private handleWordKeydown(
    event: KeyboardEvent,
    field: string,
    word: string,
  ): void {
    if (!['Enter', ' '].includes(event.key) || this.readonly) return;
    event.preventDefault();
    this.dispatchRowEvent<ShellbackLedgerRowWordDragDetail>(
      'shellback-ledger-row-word-drag-start',
      {
        nodeId: this.node.id,
        field,
        label: word,
        kind: 'text',
        value: word,
        clientX: 0,
        clientY: 0,
      },
    );
  }

  private handleLineKeydown = (event: KeyboardEvent): void => {
    if (!['Enter', ' '].includes(event.key) || this.readonly) return;
    event.preventDefault();
    this.dispatchRowEvent<ShellbackLedgerRowLineDragDetail>(
      'shellback-ledger-row-line-drag-start',
      {
        nodeId: this.node.id,
        clientX: 0,
        clientY: 0,
      },
    );
  };

  private handleAtomCommit = (event: Event): void => {
    const atom = (event.target as Element).closest<ShellbackAtom>(
      'shellback-atom',
    );
    const field = atom?.dataset.field;
    if (!atom || !field) return;
    event.stopPropagation();
    this.dispatchRowEvent<ShellbackLedgerRowAtomCommitDetail>(
      'shellback-ledger-row-atom-commit',
      {
        nodeId: this.node.id,
        field,
        ...(event as CustomEvent<ShellbackAtomCommitDetail>).detail,
      },
    );
  };

  private handleAtomDragStart = (event: Event): void => {
    const atom = (event.target as Element).closest<ShellbackAtom>(
      'shellback-atom',
    );
    const field = atom?.dataset.field;
    if (!atom || !field || this.readonly) return;
    event.stopPropagation();
    this.dispatchRowEvent<ShellbackLedgerRowWordDragDetail>(
      'shellback-ledger-row-word-drag-start',
      {
        nodeId: this.node.id,
        field,
        ...(event as CustomEvent<ShellbackAtomDragStartDetail>).detail,
      },
    );
  };

  private handleClick = (event: Event): void => {
    if ((event.target as Element).closest('shellback-atom, button, input')) {
      return;
    }
    this.dispatchRowEvent('shellback-ledger-row-select', {
      nodeId: this.node.id,
    });
  };

  private handleRowPointerDown = (event: PointerEvent): void => {
    if (
      event.defaultPrevented ||
      (event.target as Element).closest('shellback-atom, button, input')
    ) {
      return;
    }
    this.startPointerDrag(event, 'line');
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    if (event.target !== this || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    this.dispatchRowEvent('shellback-ledger-row-select', {
      nodeId: this.node.id,
    });
  };

  render() {
    let targetLabel = '';
    if (this.wordTarget === 'compatible') targetLabel = 'Compatible word';
    if (this.wordTarget === 'incompatible') targetLabel = 'Incompatible word';

    return html`
      <style>
        ${rowStyles.cssText}
      </style>
      <button
        class="ledger-gutter line-drag-target"
        type="button"
        data-drag-kind="line"
        aria-label=${`Drag line ${this.speakable}`}
        style=${`--row-depth: ${this.depth}`}
        ?disabled=${this.readonly}
        @pointerdown=${(event: PointerEvent) =>
          this.startLinePointerDrag(event)}
        @keydown=${this.handleLineKeydown}
      >
        ${String(this.lineNumber).padStart(2, '0')}
      </button>
      <span class="row-expression" style=${`--row-depth: ${this.depth}`}>
        ${this.renderExpression()}
      </span>
      ${
        targetLabel
          ? html`<span class="word-target-label" aria-hidden="true"
              >${targetLabel}</span
            >`
          : ''
      }
    `;
  }
}
