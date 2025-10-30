
const ComponentFilho = {
    //propriedades entre os componentes
    props: ['mensagem'],
    template: `
        <div>
            <h3>Componente Filho </h3>
            <p>Recebi a mensagem: {{mensagem}} </p>
        </div>
    `
}
const ComponentPai = {
    //registro do componente que iremos usar
    components: {
        'component-filho': ComponentFilho
    },
    template: `
        <div>
            <p>Sou o component pai </p>
            <component-filho :mensagem=" 'hello' ">
            </component-filho>

        </div>
    `
}

const app = Vue.createApp({
    components: {
        'component-pai': ComponentPai
    },
    template: `
        <div>
            <h2>oi</h2>
            <component-pai></component-pai>
        </div>
    `
})


//Depois de criar o app, precisamos montar
app.mount('#app')