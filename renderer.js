const btnCalcular = document.getElementById('btnCalcular');
const btnCerrar = document.getElementById('btnCerrar');

const popup = document.getElementById('popup');
const datos = document.getElementById('datos');

btnCalcular.addEventListener('click', function(){
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);

    if(isNaN(nota1) || isNaN(nota2) || isNaN(nota3)){
        alert("Por favor ingrese todas las notas");
        return;
    }

    if(nota1 < 0 || nota1 > 100 || nota2 < 0 || nota2 > 100 || nota3 < 0 || nota3 > 100){
        alert("Las notas deben estar entre 0 y 100");
        return;
    }

    let promedio = (nota1 + nota2 + nota3) / 3;
    let estado = "";

    if(promedio >= 70){
        estado = "Aprobado";
    } else{
        estado = "Reprobado";
    }

    datos.innerHTML = `<p><strong>Promedio: </strong> ${promedio.toFixed(2)}</p>
        <p><strong>Estado: </strong> ${estado}</p>`;

    popup.classList.remove('oculto');
});

btnCerrar.addEventListener('click', function(){
    popup.classList.add('oculto');
})