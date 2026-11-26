/* Regras puras de validação. Nenhum dado é enviado ou persistido. */
const ValidacaoAgendamento = (() => {
    "use strict";

    function cpf(value) {
        if (!/^[\d.\-\s]+$/.test(value)) return false;
        const digits = value.replace(/\D/g, "");
        if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
        for (let length = 9; length <= 10; length += 1) {
            let sum = 0;
            for (let index = 0; index < length; index += 1) {
                sum += Number(digits[index]) * (length + 1 - index);
            }
            const remainder = (sum * 10) % 11;
            const digit = remainder === 10 ? 0 : remainder;
            if (digit !== Number(digits[length])) return false;
        }
        return true;
    }

    function telefone(value) {
        if (!/^[\d+()\-\s]+$/.test(value)) return false;
        let digits = value.replace(/\D/g, "");
        if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) {
            digits = digits.slice(2);
        }
        if (!/^[1-9]{2}[2-9]\d{7,8}$/.test(digits)) return false;
        return digits.length === 10 || (digits.length === 11 && digits[2] === "9");
    }

    function dataLocal(date = new Date()) {
        const pad = value => String(value).padStart(2, "0");
        return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
    }

    function horarioFuturo(dateValue, timeValue, now = new Date()) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue) || !/^\d{2}:\d{2}$/.test(timeValue)) return false;
        const [year, month, day] = dateValue.split("-").map(Number);
        const [hour, minute] = timeValue.split(":").map(Number);
        const selected = new Date(year, month - 1, day, hour, minute);
        return selected.getFullYear() === year &&
            selected.getMonth() === month - 1 && selected.getDate() === day &&
            selected.getHours() === hour && selected.getMinutes() === minute &&
            selected.getTime() > now.getTime();
    }

    function preco(servico, transporte) {
        if (!["banho", "banho-tosa"].includes(servico) ||
            !["estabelecimento", "telebusca"].includes(transporte)) return null;
        return (servico === "banho" ? 50 : 90) + (transporte === "telebusca" ? 20 : 0);
    }

    return Object.freeze({ cpf, telefone, dataLocal, horarioFuturo, preco });
})();

// Permite testar as mesmas regras com Node.js, sem dependências.
if (typeof module !== "undefined" && module.exports) module.exports = ValidacaoAgendamento;
