import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareaInterface } from '../../Interfaces/TareaInfercafe';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-tareas.component.html',
  styleUrls: ['./lista-tareas.component.scss']
})
export class ListaTareasComponent {
  tareas = signal<TareaInterface[]>([]);
  private contadorId = 1;

  async nuevaTarea() {
    const { value: formValues } = await Swal.fire({
      title: 'Nueva tarea',
      html:
        `<input id="titulo" class="swal2-input" placeholder="Título de la tarea">` +
        `<textarea id="descripcion" class="swal2-textarea" placeholder="Descripción de la tarea"></textarea>`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Crear',
      cancelButtonText: 'Cancelar',
      preConfirm: () => {
        const titulo = (document.getElementById('titulo') as HTMLInputElement).value.trim();
        const descripcion = (document.getElementById('descripcion') as HTMLTextAreaElement).value.trim();

        if (!titulo || !descripcion) {
          Swal.showValidationMessage('Completa todos los campos');
          return null;
        }

        return { titulo, descripcion };
      }
    });

    if (formValues) {
      const nuevaTarea: TareaInterface = {
        id: this.contadorId++,
        titulo: formValues.titulo,
        descripcion: formValues.descripcion,
        completada: false
      };
      this.tareas.update(actual => [...actual, nuevaTarea]);
      Swal.fire('Creada ✅', 'La tarea ha sido agregada correctamente', 'success');
    }
  }

  toggleCompleta(id: number) {
    this.tareas.update(actual =>
      actual.map(t => t.id === id ? { ...t, completada: !t.completada } : t)
    );
  }

  async eliminarTarea(id: number) {
    const tarea = this.tareas().find(t => t.id === id);
    const confirm = await Swal.fire({
      title: '¿Eliminar tarea?',
      text: `Estás por eliminar "${tarea?.titulo}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (confirm.isConfirmed) {
      this.tareas.update(actual => actual.filter(t => t.id !== id));
      Swal.fire('Eliminada 🗑️', 'La tarea fue eliminada correctamente', 'success');
    }
  }

  async editarTarea(id: number) {
    const tarea = this.tareas().find(t => t.id === id);
    if (!tarea) return;

    const { value: formValues } = await Swal.fire({
      title: 'Editar tarea',
      html:
        `<input id="titulo" class="swal2-input" value="${tarea.titulo}" placeholder="Título de la tarea">` +
        `<textarea id="descripcion" class="swal2-textarea" placeholder="Descripción de la tarea">${tarea.descripcion}</textarea>`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      cancelButtonText: 'Cancelar',
      preConfirm: () => {
        const titulo = (document.getElementById('titulo') as HTMLInputElement).value.trim();
        const descripcion = (document.getElementById('descripcion') as HTMLTextAreaElement).value.trim();
        if (!titulo || !descripcion) {
          Swal.showValidationMessage('Completa todos los campos');
          return null;
        }
        return { titulo, descripcion };
      }
    });

    if (formValues) {
      this.tareas.update(actual =>
        actual.map(t =>
          t.id === id ? { ...t, titulo: formValues.titulo, descripcion: formValues.descripcion } : t
        )
      );
      Swal.fire('Actualizada ✏️', 'La tarea ha sido modificada', 'success');
    }
  }
}
