import { HttpClient } from '@angular/common/http';
import { Component, HostListener, inject, signal } from '@angular/core';

type Operator = 'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'DIVIDE';

interface CalculationResponse {
  result: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly http = inject(HttpClient);
  protected readonly display = signal('0');
  protected readonly expression = signal('');
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');

  private firstOperand: string | null = null;
  private operator: Operator | null = null;
  private replaceDisplay = true;

  protected inputDigit(digit: string): void {
    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');
    const current = this.display();
    const next = this.replaceDisplay || current === '0' ? digit : current + digit;
    this.display.set(next);
    this.replaceDisplay = false;
    this.updateExpression(next);
  }

  protected inputDecimal(): void {
    if (this.loading() || (!this.replaceDisplay && this.display().includes('.'))) {
      return;
    }

    this.errorMessage.set('');
    const next = this.replaceDisplay ? '0.' : `${this.display()}.`;
    this.display.set(next);
    this.replaceDisplay = false;
    this.updateExpression(next);
  }

  protected chooseOperator(operator: Operator): void {
    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');
    this.firstOperand = this.display();
    this.operator = operator;
    this.expression.set(`${this.firstOperand} ${this.operatorSymbol(operator)}`);
    this.replaceDisplay = true;
  }

  protected backspace(): void {
    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');
    const current = this.display();
    const next = current.length > 1 ? current.slice(0, -1) : '0';
    this.display.set(next);
    this.replaceDisplay = false;
    this.updateExpression(next);
  }

  protected clear(): void {
    this.display.set('0');
    this.expression.set('');
    this.errorMessage.set('');
    this.firstOperand = null;
    this.operator = null;
    this.replaceDisplay = true;
  }

  protected calculate(): void {
    if (this.loading() || this.firstOperand === null || this.operator === null) {
      return;
    }

    const left = this.firstOperand;
    const right = this.display();
    const operator = this.operator;
    this.loading.set(true);
    this.errorMessage.set('');

    this.http.post<CalculationResponse>('/api/calculate', { left, right, operator }).subscribe({
      next: response => {
        this.expression.set(`${left} ${this.operatorSymbol(operator)} ${right} =`);
        this.display.set(response.result);
        this.firstOperand = null;
        this.operator = null;
        this.replaceDisplay = true;
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Calculation failed. Check the operation and backend connection.');
        this.firstOperand = null;
        this.operator = null;
        this.replaceDisplay = true;
        this.loading.set(false);
      },
    });
  }

  @HostListener('window:keydown', ['$event'])
  protected handleKeyboard(event: KeyboardEvent): void {
    if (/^\d$/.test(event.key)) {
      this.inputDigit(event.key);
    } else if (event.key === '.') {
      this.inputDecimal();
    } else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      this.calculate();
    } else if (event.key === 'Escape') {
      this.clear();
    } else if (event.key === 'Backspace') {
      this.backspace();
    } else {
      const operators: Record<string, Operator> = {
        '+': 'ADD',
        '-': 'SUBTRACT',
        '*': 'MULTIPLY',
        '/': 'DIVIDE',
      };
      if (operators[event.key]) {
        this.chooseOperator(operators[event.key]);
      }
    }
  }

  private updateExpression(value: string): void {
    if (this.firstOperand !== null && this.operator !== null) {
      this.expression.set(`${this.firstOperand} ${this.operatorSymbol(this.operator)} ${value}`);
    }
  }

  private operatorSymbol(operator: Operator): string {
    const symbols: Record<Operator, string> = {
      ADD: '+',
      SUBTRACT: '−',
      MULTIPLY: '×',
      DIVIDE: '÷',
    };
    return symbols[operator];
  }
}
