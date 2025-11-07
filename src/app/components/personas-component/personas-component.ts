import { Component } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../services/service.personas';


@Component({
  selector: 'app-personas-component',
  imports: [],
  providers: [ServicePersonas],
  templateUrl: './personas-component.html',
  styleUrl: './personas-component.css',
})
export class PersonasComponent {
  public personas!: Array<Persona>;
  constructor(private _service: ServicePersonas) {}

  ngOnInit(): void {
    // this._service.getPersonasFetch().subscribe((response => {
    //   console.log("Leyendo")
    //   this.personas = response;
    // }))
    this._service.getPersonasFetch().then((response) => {
      console.log("Leyendo con Fetch")
      this.personas = response;
    })
  }
}
