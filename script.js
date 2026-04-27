const { createApp } = Vue

createApp({
    data() {
        return {
            nuevoCliente: '',
            nuevoMonto: '',
            ventas: []
        }
    },
    computed: {
        totalCartera() {
            // Calcula automáticamente el total sumando todos los saldos
            return this.ventas.reduce((total, v) => total + (v.monto - v.abono), 0);
        }
    },
    methods: {
        crearRegistro() {
            if (this.nuevoCliente && this.nuevoMonto) {
                this.ventas.push({
                    cliente: this.nuevoCliente.toUpperCase(),
                    monto: parseFloat(this.nuevoMonto),
                    abono: 0
                });
                this.nuevoCliente = '';
                this.nuevoMonto = '';
            } else {
                alert("Llena los campos, Jeison");
            }
        },
        abonar(index, cantidad) {
            this.ventas[index].abono += cantidad;
        },
        liquidar(index) {
            this.ventas.splice(index, 1);
        }
    }
}).mount('#app')