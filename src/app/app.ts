import { Component } from '@angular/core';
import { TaskService, Tarea } from './task';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  tareas: Tarea[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tareas = this.taskService.getTareas();
  }

  agregarTarea(tarea: string) {
    const texto = tarea?.trim();
    if (!texto) {
      return;
    }
    this.taskService.agregarTarea(texto);
    this.tareas = this.taskService.getTareas();
  }

  eliminarTarea(id: number) {
    this.taskService.eliminarTarea(id);
    this.tareas = this.taskService.getTareas();
  }

  toggleTarea(id: number) {
    this.taskService.toggleTarea(id);
    this.tareas = this.taskService.getTareas();
  }
}
