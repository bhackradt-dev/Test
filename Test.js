function verificar(horario1, horario2) {
    const date1 = criarData(horario1);
    const date2 = criarData(horario2);

    if (date1.getTime() === date2.getTime()) {
        console.log("Os horários são sobrepostos");
    } else {
        console.log("Os horários são válidos.");
    }
}
const entrada1 = "10/02/2026 - 10:00";
const entrada2 = "10/02/2026 - 10:00";
verificar(entrada1, entrada2);