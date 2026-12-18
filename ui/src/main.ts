import { registrarModulo } from '@argos/ui';
import { Modulo } from './app/modulo';

// Define el elemento <argos-plantilla>. Core lo crea, le entrega el objeto argos y lo monta.
void registrarModulo('argos.plantilla', Modulo);
