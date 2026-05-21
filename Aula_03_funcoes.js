// Declaração de função tradicional
function soma(a, b) {  
	return (a + b);
}
console.log(soma(10, 25));  

const subtrai = function(a, b) {  
	return a - b;
}
console.log("O valor da subtração é: ",subtrai(10, 25));

function multiplicacao(g,y,u){
	return(g*y*u)
}
console.log(multiplicacao(5,10,20));

// passado dia 18/03
function media(){
    let nfinal=0;
    n1 = 30;    
    n2 = 50;    
    n3 = 99;
    nfinal = (n1+n2+n3)/3; 
   return nfinal.toFixed(1);
}
 console.log("A média Final do aluno é: ",media());