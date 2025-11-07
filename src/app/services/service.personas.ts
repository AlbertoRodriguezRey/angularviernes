import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import axios from "axios";
@Injectable()
export class ServicePersonas {
    //PARA PODER REALIZAR PETICIONES, NECESITAMOS EL OBJETO
    //HttpClient
    //DICHO OBJETO DEBEMOS INYECTARLO EN LAS CLASES QUE UTILICEMOS CON APIS
    constructor(private _http: HttpClient) {}

    //SI VAMOS A DEVOLVER UNA PETICIOS, EL OBJETO A DEVOLVER ES
    //UN Observable<any> PARA PODER SUSCRIBIRNOS

    getPersonas(): Observable<any> {
        console.log("GET")
        let urlApi = environment.urlApiPersonas
        let request = "api/personas";
        return this._http.get(urlApi + request);
    }

    getPersonasPromise(): Promise<any> {
        console.log("GET con Promise")
        let urlApi = environment.urlApiPersonas
        let request = "api/personas";
        let promise = new Promise((resolve) => {
            this._http.get(urlApi + request).subscribe((response) => {
                resolve(response);
            })
        })
        return promise;
    }
    getPersonasAxios(): Promise<any> {
        console.log("GET con Axios")
        let urlApi = environment.urlApiPersonas
        let request = "api/personas";
        return axios.get(urlApi + request);
    }

    getPersonasFetch(): Promise<any> {
        console.log("GET con Fetch")
        let urlApi = environment.urlApiPersonas
        let request = "api/personas";
        return fetch(urlApi + request).then(response => response.json());
    }
}