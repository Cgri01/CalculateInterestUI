import { Component } from '@angular/core';
import { Faiz } from '../../services/faiz';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-faiz-excel',
  standalone: false,
  templateUrl: './faiz-excel.html',
  styleUrl: './faiz-excel.css'
})
export class FaizExcel {

  selectedFile: File | null = null;

  constructor(private faizService : Faiz) {}

  onFileSelected(event : any ) {
    this.selectedFile = event.target.files[0];
  }


  onUpload() {
    if (!this.selectedFile) return;
    
    this.faizService.uploadExcel(this.selectedFile).subscribe({
      next : (res) => {
        saveAs(res , "HesaplanmisFaizler.xlsx");
        alert("Basariyla hesaplandi ve indirildi!");
      }, 
      error : (err) => {
        console.error(err);
        alert("Dosya islenirken bir hata olustu");
      }
    });
  }

}
