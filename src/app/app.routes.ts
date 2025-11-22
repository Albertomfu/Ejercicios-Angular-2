import { Routes } from '@angular/router';

// Componentes
import { InicioComponent } from './components/inicio/inicio.component';
import { AcercaComponent } from './components/acerca/acerca.component';
import { NoEncontradoComponent } from './components/no-encontrado/no-encontrado.component';
import { TarjetaPadreComponent } from './input/tarjeta-padre/tarjeta-padre.component';
import { PipeComponent } from './components/pipe/pipe.component';
import { ContadorComponent } from './components/contador/contador.component';
import { TarjetaEstudiantePadreComponent } from './input/tarjeta-estudiante-padre/tarjeta-estudiante-padre.component';
import { PadreComponent } from './output/padre/padre.component';
import { SaludoServidorComponent } from './components/saludo-servidor/saludo-servidor.component';
import { NgclassComponent } from './components/ngclass/ngclass.component';
import { GestionStockComponent } from './components/gestion-stock/gestion-stock.component';

// Seguridad
import { LoginComponent } from './seguridad/login/login.component';
import { SecretPageComponent } from './seguridad/secret-page/secret-page.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'acerca', component: AcercaComponent },
  { path: 'noEncontrado', component: NoEncontradoComponent },
  { path: 'tarjetaPadre', component: TarjetaPadreComponent },
  { path: 'primerPipes', component: PipeComponent },
  { path: 'contador', component: ContadorComponent },
  { path: 'ListaEstudiantes', component: TarjetaEstudiantePadreComponent },
  { path: 'padreOutput', component: PadreComponent },
  { path: 'saludoServer', component: SaludoServidorComponent },
  { path: 'ngclass', component: NgclassComponent },
  { path: 'gestionStock', component: GestionStockComponent },

  { path: 'login', component: LoginComponent },
  { path: 'secret', component: SecretPageComponent, canActivate: [authGuard] },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' },
];
