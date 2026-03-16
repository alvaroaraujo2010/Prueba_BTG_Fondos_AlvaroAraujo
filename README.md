<<<<<<< HEAD
# Prueba_BTG_Fondos_AlvaroAraujo
=======
# Prueba técnica Front-End - BTG Fondos

## Descripción
Aplicación en Angular 18 para la gestión de fondos FPV y FIC de un cliente único con saldo inicial de COP $500.000.

## Cobertura de la prueba

### Requisitos funcionales
1. **Visualizar la lista de fondos disponibles**  
   La pantalla principal carga los 5 fondos definidos en la prueba y muestra nombre, categoría, monto mínimo y posición actual.

2. **Suscribirse a un fondo si cumple con el monto mínimo**  
   Cada fondo tiene una acción de suscripción. El formulario valida monto mínimo y método de notificación.

3. **Cancelar participación y ver el saldo actualizado**  
   Si el usuario tiene participación activa, puede cancelar la posición completa. El saldo disponible se actualiza en tiempo real.

4. **Visualizar historial de transacciones**  
   Se registran suscripciones y cancelaciones con fecha, monto, fondo y método de notificación cuando aplica.

5. **Seleccionar método de notificación**  
   El flujo de suscripción permite elegir entre email y SMS.

6. **Mostrar mensajes de error si no hay saldo suficiente**  
   El servicio de suscripción valida saldo disponible antes de confirmar la operación y muestra feedback visual.

### Requisitos técnicos
- **Angular 18** con componentes standalone.
- **Servicios y observables** mediante `BehaviorSubject`, `Observable`, `combineLatest`, `map` y `async pipe`.
- **Validaciones de formularios** con `ReactiveFormsModule`.
- **Diseño responsivo** para escritorio y móvil.
- **API REST simulada** con un `MockApiService` que representa un backend local asincrónico.
- **Loading states y manejo de errores** visibles en la interfaz.
- **Código limpio y estructurado** por capas: `core`, `features`, `shared`.

### Extras incluidos
- **Pruebas unitarias** para servicio de negocio y componente principal.
- **Router de Angular**.
- **Componentes reutilizables** para saldo, fondo e historial.

## Datos base de la prueba
- Saldo inicial: **COP $500.000**
- Fondos:
  - FPV_BTG_PACTUAL_RECAUDADORA - COP $75.000 - FPV
  - FPV_BTG_PACTUAL_ECOPETROL - COP $125.000 - FPV
  - DEUDAPRIVADA - COP $50.000 - FIC
  - FDO-ACCIONES - COP $250.000 - FIC
  - FPV_BTG_PACTUAL_DINAMICA - COP $100.000 - FPV

## Arquitectura

### `MockApiService`
Simula el consumo de una API REST local con delays, consulta de fondos, historial y persistencia en memoria de transacciones y participaciones.

### `FundsService`
Obtiene la lista de fondos y administra estados de carga y error.

### `WalletService`
Controla el saldo del cliente mediante un `BehaviorSubject`.

### `PortfolioService`
Administra las posiciones activas en fondos.

### `TransactionService`
Centraliza el historial de transacciones y sus estados de carga.

### `SubscriptionService`
Contiene las reglas de negocio:
- valida el monto mínimo
- valida el saldo disponible
- registra la suscripción
- procesa cancelaciones
- sincroniza portafolio, saldo e historial

## Ejecutar el proyecto

### Requisitos
- Node.js 20 o superior
- npm 10 o superior

### Instalación
```bash
npm install
```

### Ambiente local
```bash
npm start o ng serve -open
```
La aplicación quedará disponible en `http://localhost:4200`.

### Pruebas
```bash
npm test
```

### Build
```bash
npm run build
```

## Flujo funcional esperado
1. El usuario visualiza el saldo y los fondos disponibles.
2. Elige un fondo y abre el modal de suscripción.
3. Ingresa un monto válido y selecciona email o SMS.
4. Si cumple las reglas, la operación actualiza saldo, portafolio e historial.
5. Si no cumple, la interfaz muestra el error correspondiente.
6. Si tiene una posición activa, puede cancelarla y el dinero vuelve al saldo disponible.
>>>>>>> 9b30857 (Commit inicial para entregar pruebas)
