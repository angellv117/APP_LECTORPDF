import { ChangeDetectionStrategy, Component } from '@angular/core';
import { InputUploadPDFsComponent } from "src/app/components/input-uploadPDFs.component/input-uploadPDFs.component";

@Component({
  selector: 'app-lector-pdf-page',
  imports: [InputUploadPDFsComponent],
  templateUrl: './lectorPDF-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class LectorPDFPage { }
