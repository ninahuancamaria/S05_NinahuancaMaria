import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarea } from '../task';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input() tareas: Tarea[] = [];
  @Output() eliminar = new EventEmitter<number>();
  @Output() toggleCompletada = new EventEmitter<number>();

  eliminarTarea(id: number) {
    this.eliminar.emit(id);
  }

  toggleCompletar(id: number) {
    this.toggleCompletada.emit(id);
  }
}

