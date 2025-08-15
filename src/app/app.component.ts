import { Component } from '@angular/core';
import { FieldSettingsComponent } from './components/field-settings/field-settings.component';
import { FormElementsMenuComponent } from './components/form-elements-menu/form-elements-menu.component';
import { MainCanvasComponent } from './components/main-canvas/main-canvas.component';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-root',
  imports: [
    MainCanvasComponent,
    FieldSettingsComponent,
    FormElementsMenuComponent,
    DragDropModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'template-builder-zoaib-khan-code';
}
