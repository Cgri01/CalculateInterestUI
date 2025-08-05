import { Component, OnInit } from '@angular/core';
import { ProcessService } from '../../services/process-service';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-process',
  standalone: false,
  templateUrl: './process.html',
  styleUrl: './process.css'
})
export class Process implements OnInit{
  processes : any[] = [];
  newProcess = {
   // id : "",
    sonTarih :"", //new Date().toISOString().split("T")[0], //Bugunun tarihi default
    ilkTarih :"", //new Date().toISOString().split("T")[0],
    faizOrani : ""    
  };
  //newProcess: any = {};
  
  constructor(private service : ProcessService , private router: Router , private authService : AuthService) {}

  //PROCESSLERI CAGIRMA:

  ngOnInit(): void {
    if (!this.authService.currentUserValue) {
      this.router.navigate(['/login']);
      return;
    }
    if (this.authService.currentUserValue.role !== "Admin" &&
        this.authService.currentUserValue.role !== "User"
    ) 
    {
      this.router.navigate(['/excel']);

    }
    this.loadProcesses();
  }

   loadProcesses(){
     this.service.getAllProcesses().subscribe({
       next: (res) => this.processes = res,
       error : () => alert("Faiz oranlari tablosuna erişilemiyor!!!!")
     });
   }

  //PROCESS EKLEME
  addProcess() {

    //Gerekli alan kontrolü:
    if (!this.newProcess.ilkTarih || !this.newProcess.faizOrani){
      alert("Lutfen gerekli alanları doldurdun!")
      return;
    }

    //Tarih format kontrolu
    if (!this.isValidDate(this.newProcess.ilkTarih) || !this.isValidDate(this.newProcess.sonTarih)){
      alert("Lutfen gecerli bir tarih formati giriniz! (GG.AA.YYYY)")
      return;

    }
    const requestData = {
      ilkTarih : this.newProcess.ilkTarih,
      sonTarih : this.newProcess.sonTarih || null,
      faizOrani : this.newProcess.faizOrani
    };

    this.service.addProcess(requestData).subscribe({
      next: () => {
        alert("Yeni bilgiler eklendi.")
        this.loadProcesses();
        this.resetForm();
      },
      error: (err) => {
        console.error(err);
        alert("Bilgiler eklenirken hata olustu!!!!");
      }
    })

    // this.service.addProcess(this.newProcess).subscribe({
    //   next: () => {
    //     alert("Yeni bilgiler eklendi!");
    //     this.ngOnInit();
    //   },
    //   error: () => alert("Bilgiler eklenirken bir hata olustu!!!")
    // });
  }

  private isValidDate(dateString: string) : boolean{
    //Basit tarih validasyonu:
    return /^\d{2}\.\d{2}\.\d{4}$/.test(dateString);
  }

  private formatDateForBackend(dateString: string) : string {
    //GG.AA.YYYY ->   YYYY-AA-GG
    const parts = dateString.split(".");
    return `${parts[2]} - ${parts[1]} - ${parts[0]}`;
  }

  private resetForm() {
    this.newProcess = {
      ilkTarih: "",
      sonTarih: "",
      faizOrani: ""
    };
  }

  //UPDATE:
  updateProcess(process:any) {
    this.service.updateProcess(process.id , process).subscribe({
      next: () =>{
        alert("Bilgiler guncellendi")
        this.loadProcesses();
      },
      error: () => alert("Guncelleme hatası!!!")
    });
  }

  //DELETE:
  deleteProcess(id:number){
    if (confirm("Silmek istediğinize emin misiniz?")){
      this.service.deleteProcess(id).subscribe({
        next: () => {
          alert("Silindi!")
          this.loadProcesses();
        },
        error: () => alert("Silinirken bir hata olustu!")
      });
    }
  }

}
