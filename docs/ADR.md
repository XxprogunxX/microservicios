# Architectural Decision Records (ADR)

## ADR-001: Comunicación Síncrona REST API vs Bus de Eventos Asíncrono

**Fecha:** 2024-12-19  
**Estado:** Aceptado  
**Contexto:** Decisión de arquitectura para el prototipo del sistema universitario

### Decisión

Se ha decidido implementar comunicación síncrona usando REST APIs en lugar de un bus de eventos asíncrono para el prototipo inicial del sistema.

### Contexto

Durante el diseño inicial del sistema universitario, se evaluaron dos enfoques principales para la comunicación entre microservicios:

1. **Comunicación Síncrona (REST API)**: Los servicios se comunican directamente mediante llamadas HTTP
2. **Comunicación Asíncrona (Event Bus)**: Los servicios se comunican mediante eventos a través de un bus de mensajes

### Opciones Consideradas

#### Opción A: REST API Síncrona
- **Pros:**
  - Simplicidad de implementación y debugging
  - Fácil de entender para desarrolladores junior
  - Herramientas de desarrollo maduras (Postman, curl)
  - Transacciones ACID más fáciles de manejar
  - Menor complejidad operacional

- **Contras:**
  - Acoplamiento temporal entre servicios
  - Posibles problemas de disponibilidad (cascada de fallos)
  - Menor escalabilidad en escenarios de alta concurrencia

#### Opción B: Event Bus Asíncrono
- **Pros:**
  - Desacoplamiento temporal entre servicios
  - Mayor escalabilidad
  - Tolerancia a fallos mejorada
  - Patrones de integración más flexibles

- **Contras:**
  - Mayor complejidad de implementación
  - Debugging más complejo
  - Posible inconsistencia eventual
  - Curva de aprendizaje más pronunciada

### Decisión

Se eligió la **Opción A (REST API Síncrona)** por las siguientes razones:

1. **Naturaleza del Prototipo**: Este es un prototipo funcional que debe demostrar conceptos básicos de microservicios sin la complejidad adicional de sistemas de mensajería.

2. **Simplicidad de Desarrollo**: El equipo puede enfocarse en la lógica de negocio sin preocuparse por la complejidad de la infraestructura de mensajería.

3. **Facilidad de Testing**: Las APIs REST son más fáciles de probar y validar durante el desarrollo.

4. **Rapidez de Implementación**: Permite tener un sistema funcional más rápidamente para demostraciones.

### Consecuencias

#### Positivas
- Desarrollo más rápido del prototipo
- Fácil debugging y monitoreo
- Implementación directa de patrones de integración
- Menor infraestructura requerida

#### Negativas
- Acoplamiento temporal entre servicios
- Posibles problemas de escalabilidad en producción
- Necesidad de migración futura si se requiere mayor desacoplamiento

### Migración Futura

Se documenta que en una implementación de producción, se evaluará la migración a un patrón de comunicación asíncrona usando tecnologías como:
- Apache Kafka
- RabbitMQ
- AWS SQS/SNS
- Azure Service Bus

### Referencias

- [Microservices Patterns](https://microservices.io/patterns/communication-style/messaging.html)
- [Building Microservices - Sam Newman](https://www.oreilly.com/library/view/building-microservices/9781491950340/)
- [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/)

