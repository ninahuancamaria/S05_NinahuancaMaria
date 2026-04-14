import { Injectable } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Tarea 1', completada: false },
    { id: 2, titulo: 'Tarea 2', completada: false },
    { id: 3, titulo: 'Tarea 3', completada: false },
  ];

  getTareas() {
    return this.tareas;
  }

  agregarTarea(titulo: string) {
    this.tareas.push({
      id: Date.now(),
      titulo: titulo.trim(),
      completada: false,
    });
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter((tarea) => tarea.id !== id);
  }

  toggleTarea(id: number) {
    const tarea = this.tareas.find((item) => item.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }
}



  