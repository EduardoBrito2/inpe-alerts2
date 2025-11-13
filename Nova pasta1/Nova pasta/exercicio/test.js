// 1-
const { processarAlerta } = require('./teste1'); 
test("processamento completo de alerta crítico", () => {
const resultado = processarAlerta(90);
expect(resultado).toBe("Notificação enviada: Crítico");
});

// 2-
const api = { enviar: jest.fn(() => "Simulado!") };
test("simulação de envio", () => {
const resposta = api.enviar();
expect(resposta).toBe("Simulado!");
});
