import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import {
  ShellbackLedgerBarChunkDragDetail,
  ShellbackLedgerBarRail,
  ShellbackLedgerBarSnapState,
} from './ShellbackLedgerBar.js';
import './shellback-ledger-bar.js';

const hunkStyles = css`
  :host {
    position: relative;
    display: block;
    min-width: 0;
  }

  :host([selection-level='1']) {
    --hunk-selection-surface: var(--shellback-color-selection-hunk-1, #c7ddef);
  }

  :host([selection-level='2']) {
    --hunk-selection-surface: var(--shellback-color-selection-hunk-2, #98bfdc);
  }

  :host([selection-level='3']) {
    --hunk-selection-surface: var(--shellback-color-selection-hunk-3, #679bc6);
  }

  :host([selection-level='4']),
  :host([selection-level='5']) {
    --hunk-selection-surface: var(--shellback-color-selection-hunk-4, #3d77aa);
  }

  shellback-ledger-bar {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 2.25rem;
  }

  .hunk-content {
    margin-inline-start: 2.75rem;
    min-width: 0;
    background: var(--hunk-selection-surface, transparent);
  }
`;

export class ShellbackLedgerHunk extends LitElement {
  static styles = hunkStyles;

  @property({ type: String, attribute: 'node-id' })
  nodeId = '';

  @property({ type: String })
  label = '';

  @property({ type: String, reflect: true })
  rail: ShellbackLedgerBarRail = 'procedure';

  @property({ type: String, attribute: 'snap-state', reflect: true })
  snapState: ShellbackLedgerBarSnapState = 'none';

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ attribute: false })
  selectedLevel = 0;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener(
      'shellback-ledger-bar-chunk-drag-start',
      this.handleChunkDrag,
    );
  }

  disconnectedCallback(): void {
    this.removeEventListener(
      'shellback-ledger-bar-chunk-drag-start',
      this.handleChunkDrag,
    );
    super.disconnectedCallback();
  }

  protected updated(): void {
    this.setAttribute('role', 'group');
    this.setAttribute('aria-label', `Chunk ${this.label}`);
    if (this.selectedLevel === 0) {
      this.removeAttribute('selection-level');
    } else {
      this.setAttribute('selection-level', String(this.selectedLevel));
    }
  }

  private handleChunkDrag = (event: Event): void => {
    event.stopPropagation();
    const EventConstructor =
      this.ownerDocument.defaultView?.CustomEvent ?? CustomEvent;
    this.dispatchEvent(
      new EventConstructor<ShellbackLedgerBarChunkDragDetail>(
        'shellback-ledger-hunk-chunk-drag-start',
        {
          bubbles: true,
          composed: true,
          detail: (event as CustomEvent<ShellbackLedgerBarChunkDragDetail>)
            .detail,
        },
      ),
    );
  };

  render() {
    return html`
      <shellback-ledger-bar
        .nodeId=${this.nodeId}
        .label=${this.label}
        .rail=${this.rail}
        .snapState=${this.snapState}
        .selected=${this.selected}
        .selectedLevel=${this.selectedLevel}
        ?readonly=${this.readonly}
      ></shellback-ledger-bar>
      <div class="hunk-content">
        <slot></slot>
      </div>
    `;
  }
}
