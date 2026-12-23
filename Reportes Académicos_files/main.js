// ------ FUNCIONES MALLA CURRICULAR ------

var masAsignaturas=0  ;
function setMasAsignaturasPorCiclo(cantAsignaturas){
  if(cantAsignaturas>masAsignaturas){
    masAsignaturas = cantAsignaturas;
  }
}


// -----------------------------

function generarMalla(data){

  /* --- Almacenando data en arreglo bidimensional --- */
  arrayAsignaturasGeneral = new Array();//Arreglo bidimensional que almacena asignaturas por ciclo
  arrayAsignaturasCiclo = new Array();//Arreglo unidimensional temporal que almacena asignturas de un ciclo deterinado
  var ciclo=data[0][3];//Primer ciclo con el que comienza data (Normalmente es 1)
  $.each(data, function(i, item) {//Función de jQuery quer permite recorrer data
    arrayAsignaturasCiclo.push(item);//Se almacena asignatura en Arreglo unidimensional temporal
    if(typeof data[i+1] !== 'undefined' && data[i+1][3]!=ciclo){// Si la siguiente asignatura pertence a otro ciclo...
      arrayAsignaturasGeneral.push(arrayAsignaturasCiclo);//Se almacena arreglo unidimensional temporal en el arreglo bidimensional
      setMasAsignaturasPorCiclo(arrayAsignaturasCiclo.length);//Se busca la cantidad máxima de ciclos pertenecientes a un determinado ciclo
      arrayAsignaturasCiclo = new Array();//Se limpia el arreglo unidimensional temporal para el siguiente ciclo
      ciclo=data[i+1][3];//Se actualiza la variable que compara ciclos
    }
  });
  arrayAsignaturasGeneral.push(arrayAsignaturasCiclo);//Śe almacena las asignaturas del último ciclo
  setMasAsignaturasPorCiclo(arrayAsignaturasCiclo.length);//Se busca la cantidad máxima de ciclos pertenecientes a un determinado ciclo

  /* --- Completando ciclos con menos asignaturas en Arreglo bidimensional --- */
  for(var i=0;i<arrayAsignaturasGeneral.length;i++){
    var numAsignaturasCiclo = arrayAsignaturasGeneral[i].length;
    for(var j=0;j<(masAsignaturas-numAsignaturasCiclo);j++){//Se rellenará ciclo hasta que tenga el máximo de ciclos
      arrayAsignaturasGeneral[i].push("RELLENO");
    }
  }

  // console.log(arrayAsignaturasGeneral);

  /* --- Imprimiendo Malla Curricular en HTML --- */

  $('#tablaMallaCurricular thead tr th').remove();
  $('#tablaMallaCurricular tbody tr').remove();

  for(var i=0;i<arrayAsignaturasGeneral.length;i++){
    $('#tablaMallaCurricular thead tr').append("<th>"+convertirARomanos(i+1)+"</th>");
  }

  for(var i=0;i<masAsignaturas;i++){
    $('#tablaMallaCurricular tbody').append('<tr id="asign_'+i+'"></tr>');
    for(var j=0;j<arrayAsignaturasGeneral.length;j++){
      if(arrayAsignaturasGeneral[j][i]!="RELLENO"){
        // switch(arrayAsignaturasGeneral[j][i][6]){
          // case 'Regular': clase="color-asignatura-tn";break;
          // case 'Electivo': clase="color-asignatura-te";break;
          // case 'Taller Técnico': clase="color-asignatura-tt";break;
          // case 'Prácticas Pre - Profesionales': clase="color-asignatura-tp";break;
          // case 'Internado': clase="color-asignatura-ti";break;
          // case 'Actividad': clase="color-asignatura-ta";break;
        // }
        clase="";
        if(j%2==0){
          clase="tabla-zebra";
        }

        $('#asign_'+i).append("<td class='"+clase+"'>"+arrayAsignaturasGeneral[j][i][4]+"</td>");
      }
      else{
        $('#asign_'+i).append("<td style='background-color: #E8E8E8;border: 0px none;'></td>");
      }


    }
  }


}

//---------------------------------------

function generarProgreso(data){
  var ciclo = 0;
  console.log(data);
  $('#progresoCurricular section').remove();
  $.each(data, function(i, item) {//Función de jQuery quer permite recorrer data
    if(item[5]!=ciclo)// Si es diferente ciclo
    { 
      ciclo=item[5];
      $('#progresoCurricular').append("<section id='ciclo_"+ciclo+"' class='su-seccion'><h2>"+nombreCiclo(ciclo)+" periodo académico</h2><table class='su-table-2'><thead class='su-table-2__head'><tr><th>Código</th><td class='left'>Asignaturas</th><th>Créditos</th><th style='width:150px;'>Estado</th><th style='width:150px;'>Nota</th><th style='width:150px;'>Veces llevado</th></tr></thead><tbody class='su-table-2__body' id='body_"+ciclo+"'></tbody></table></section>");
    }
    $("#body_"+ciclo).append("<tr><td style='width:150px;'>"+item[6]+"</td><td style='width:450px;' class='left'>"+item[7]+"</td><td class='center'>"+item[8]+"</td><td><span class='su-btn-"+item[3]+"'>"+primeraLetraMayuscula(item[3])+"</span></td><td class='center'>"+item[12]+"</td><td class='center'>"+item[14]+"</td></tr>");
  });
}

//---------------------------------------

function nombreCiclo(ciclo){
  var retorno;
  switch (parseInt(ciclo)){
    case 1: retorno = '1.º'; break;
    case 2: retorno = '2.º'; break;
    case 3: retorno = '3.º'; break;
    case 4: retorno = '4.º'; break;
    case 5: retorno = '5.º'; break;
    case 6: retorno = '6.º'; break;
    case 7: retorno = '7.º'; break;
    case 8: retorno = '8.º'; break;
    case 9: retorno = '9.º'; break;
    case 10: retorno = '10.º'; break;
    case 11: retorno = '11.º'; break;
    case 12: retorno = '12.º'; break;
    case 13: retorno = 'DECIMO TERCER'; break;
    case 14: retorno = 'DECIMO CUARTO'; break;
    case 15: retorno = 'DECIMO QUINTO'; break;
    case 16: retorno = 'DECIMO SEXTO'; break;
    case 17: retorno = 'DECIMO SÉPTIMO'; break;
    case 18: retorno = 'DECIMO OCTAVO'; break;
    case 19: retorno = 'DECIMO NOVENO'; break;
    case 20: retorno = 'VIGESIMO'; break;
  }
  return retorno;
}


//---------------------------------------

function primeraLetraMayuscula(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// -----------------------------

function convertirARomanos(n) {
  var
    values = [1, 5, 10, 50, 100, 500, 1000],
    letras = ['I', 'V', 'X', 'L', 'C', 'D', 'M'],
    res = [],
    num, letra, val, pos, insert
  for(var i = 6; num = values[i], letra = letras[i]; i--) {
    // Suficientemente grande
    if(n >= num) {
      // Número de letras repetidas
      var r = Math.floor(n / num); 
      // Restamos el actual
      n -= r * num; 
      if(r < 4){
        // Metemos las letras
        while(r--){
          res.push(letra);
        }
      } else {
        // No se pueden repetir 4+ veces
        val = res.pop(); // Última letra
        // Si es el string vacío o letra == "M" (no hay anterior)
        // usamos la letra anterior a esta
        pos = (val ? letras.indexOf(val) : i) + 1; 
        // Y si letra == "M" -> letras[pos] no existirá y usamos M
        insert = letra + (letras[pos] || 'M'); 
        // Insertamos el string
        res.push(insert);
      }
    } else {
      // Si no vamos a poner letra usamos un ""
      // para que no afecte pop
      res.push('');
    }
  }
  return res.join('');
}


// FUNCION DE RANKING

function generarRankingAdministrativo(data){
  /* --- Limpiando los valores de las tablas  --- */
  $('#ranking thead tr th').remove();
  $('#ranking tbody tr').remove();
  $('#ranking thead tr').append("<th>RANKING</th><th>CÓDIGO</th><th>DATOS PERSONALES</th><th>PONDERADO</th>");
  $.each(data, function(i, item) {
  //Función de jQuery quer permite recorrer data
    $("#ranking tbody").append("<tr><td>"+item[0]+"</td><td class='left'>"+item[7]+"</td><td class='left'>"+item[8]+"</td><td class='left'>"+parseFloat(item[9]).toFixed(4)+"</td></tr>");
  });
}

function generarDesercionAdministrativo(data){
  /* --- Limpiando los valores de las tablas  --- */
      $('#Desercion thead tr th').remove();
      $('#Desercion tbody tr').remove();

      $('#DesercionRelacion thead tr th').remove();
      $('#DesercionRelacion tbody tr').remove();

    
      $('#Desercion thead tr').append("<th>SEDE</th><th>FACULTAD</th><th>ESCUELA PROFESIONAL</th><th>MODALIDAD</th><th>PLAN EST.</th><th>VARONES MAT.</th><th>MUJERES MAT.</th><th>TOTAL MATRICULADOS</th><th>DESERCIÓN VARONES</th><th>DESERCIÓN MUJERES</th><th>TOTAL DESERCIÓN</th><th>PORCENTAJE %</th>");
      $.each(data, function(i, item) {
      //Función de jQuery quer permite recorrer data
        $("#Desercion tbody").append("<tr><td>"+item[0]+"</td><td class='left'>"+item[1]+"</td><td class='left'>"+item[2]+"</td><td class='left'>"+item[3]+"</td><td class='left'>"+item[4]+"</td><td class='left'>"+item[5]+"</td><td class='left'>"+item[6]+"</td><td class='left'>"+item[7]+"</td><td class='left'>"+item[8]+"</td><td class='left'>"+item[9]+"</td><td class='left'>"+item[10]+"</td><td class='left'>"+item[11]+"</td></tr>");
      });
  }

function generarDesercionRelacion(data){
  /* --- Limpiando los valores de las tablas  --- */
      $('#DesercionRelacion thead tr th').remove();
      $('#DesercionRelacion tbody tr').remove();
      $('#DesercionRelacion thead tr').append("<th>SEDE</th><th>FACULTAD</th><th>ESCUELA PROFESIONAL</th><th>MODALIDAD</th><th>PLAN EST.</th><th>CODIGO</th><th>DAT. PERSONALES</th><th>SEXO</th><th>NIVEL MAT.</th><th>EMAIL INST.</th><th>EMAIL PERSONAL</th><th>CELULAR</th>");
      $.each(data, function(i, item) {
      //Función de jQuery quer permite recorrer data
        $("#DesercionRelacion tbody").append("<tr><td>"+item[0]+"</td><td class='left'>"+item[1]+"</td><td class='left'>"+item[2]+"</td><td class='left'>"+item[3]+"</td><td class='left'>"+item[4]+"</td><td class='left'>"+item[5]+"</td><td class='left'>"+item[6]+"</td><td class='left'>"+item[7]+"</td><td class='left'>"+item[8]+"</td><td class='left'>"+item[9]+"</td><td class='left'>"+item[10]+"</td><td class='left'>"+item[11]+"</td></tr>");
      });
  }