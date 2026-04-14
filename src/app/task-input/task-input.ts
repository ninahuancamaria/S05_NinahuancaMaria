
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-task-input',
  standalone: false,
  templateUrl: './task-input.html',
  styleUrl: './task-input.css'
})
export class TaskInput {

  nuevaTarea: string = '';
  @Output() tareaAgregada = new EventEmitter<string>();

  agregar() {
    const texto = this.nuevaTarea.trim();
    if (!texto) {
      return;
    }
    this.tareaAgregada.emit(texto);
    this.nuevaTarea = '';
  }

}
