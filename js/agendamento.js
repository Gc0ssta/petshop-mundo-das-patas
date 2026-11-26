/* Formulário demonstrativo: validação, resumo e confirmação somente nesta página. */
(() => {
    "use strict";

    const form = document.getElementById("form-agendamento");
    if (!form) return;

    const fields = document.getElementById("campos-agendamento");
    const errors = document.getElementById("resumo-erros");
    const confirmation = document.getElementById("confirmacao");
    const confirmedDetails = document.getElementById("resumo-confirmado");
    const formArea = document.getElementById("area-formulario");
    const dateField = document.getElementById("data");
    const timeField = document.getElementById("horario");
    const rules = ValidacaoAgendamento;
    const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
    const labels = {
        "nome-cliente": "Nome", endereco: "Endereço", cpf: "CPF", sexo: "Sexo",
        telefone: "Telefone", email: "E-mail", "nome-pet": "Nome do pet",
        raca: "Raça", idade: "Idade", servico: "Serviço", transporte: "Transporte",
        data: "Data", horario: "Horário", ciente: "Ciência da simulação"
    };
    const serviceLabels = { banho: "Banho", "banho-tosa": "Banho e tosa" };
    const transportLabels = {
        estabelecimento: "Entrega no estabelecimento (sem tele-busca)",
        telebusca: "Tele-busca (ida e volta)"
    };

    function controlsFor(name) {
        return Array.from(form.querySelectorAll("input, select")).filter(field => field.name === name);
    }

    function valueOf(name) {
        const control = form.elements.namedItem(name);
        return control ? control.value.trim() : "";
    }

    function setError(name, message) {
        const messageElement = document.getElementById("erro-" + name);
        messageElement.textContent = message;
        messageElement.hidden = !message;
        controlsFor(name).forEach(field => {
            field.setCustomValidity(message);
            if (message) field.setAttribute("aria-invalid", "true");
            else field.removeAttribute("aria-invalid");
        });
    }

    function refreshDate() {
        dateField.min = rules.dataLocal();
    }

    function errorFor(name) {
        const controls = controlsFor(name);
        controls.forEach(field => field.setCustomValidity(""));
        const field = controls[0];
        const value = valueOf(name);

        if (name === "ciente") return field.checked ? "" : "Confirme que você está ciente de que esta é uma simulação.";
        if (!value) {
            if (name === "servico") return "Escolha banho ou banho e tosa.";
            if (name === "transporte") return "Escolha tele-busca ou entrega no estabelecimento.";
            return "Preencha o campo " + labels[name].toLowerCase() + ".";
        }
        if (["nome-cliente", "nome-pet", "raca"].includes(name) &&
            (value.length < 2 || !/\p{L}/u.test(value))) {
            return "Informe pelo menos dois caracteres, incluindo letras.";
        }
        if (name === "endereco" && value.length < 5) return "Informe rua, número, bairro e cidade.";
        if (name === "cpf" && !rules.cpf(value)) return "Informe um CPF com 11 dígitos e verificadores válidos.";
        if (name === "telefone" && !rules.telefone(value)) return "Informe um telefone brasileiro válido com DDD.";
        if (name === "email" && field.validity.typeMismatch) return "Informe um e-mail no formato nome@exemplo.com.";
        if (name === "idade" && (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 99)) {
            return "Informe uma idade entre 0 e 99 anos.";
        }
        if (name === "data" && value < dateField.min) return "Escolha hoje ou uma data futura.";
        if (name === "horario" && dateField.value && dateField.value >= dateField.min &&
            !rules.horarioFuturo(dateField.value, value)) {
            return "Escolha uma data e um horário futuros, conforme o relógio do seu dispositivo.";
        }
        if (!field.validity.valid) {
            if (field.validity.stepMismatch && name === "idade") return "Use no máximo uma casa decimal para a idade.";
            if (field.validity.stepMismatch && name === "horario") return "Informe horas e minutos, sem segundos.";
            return "Confira o valor informado em " + labels[name].toLowerCase() + ".";
        }
        return "";
    }

    function updateSummary() {
        const service = valueOf("servico");
        const transport = valueOf("transporte");
        const price = rules.preco(service, transport);
        document.getElementById("resumo-servico").textContent = serviceLabels[service] || "Escolha um serviço.";
        document.getElementById("resumo-transporte").textContent = transportLabels[transport] || "Escolha como trazer seu pet.";
        document.getElementById("resumo-valor").textContent = price === null ? "—" : currency.format(price);
    }

    function clearErrors() {
        Object.keys(labels).forEach(name => setError(name, ""));
        errors.replaceChildren();
        errors.hidden = true;
    }

    function showErrors(invalid) {
        const heading = document.createElement("h2");
        heading.textContent = "Revise os campos indicados";
        const list = document.createElement("ul");
        invalid.forEach(({ name, message }) => {
            const item = document.createElement("li");
            const link = document.createElement("a");
            const control = controlsFor(name)[0];
            link.href = "#" + control.id;
            link.textContent = labels[name] + ": " + message;
            link.addEventListener("click", event => {
                event.preventDefault();
                control.focus();
            });
            item.append(link);
            list.append(item);
        });
        errors.replaceChildren(heading, list);
        errors.hidden = false;
        errors.focus();
    }

    function showConfirmation() {
        const service = valueOf("servico");
        const transport = valueOf("transporte");
        const [year, month, day] = dateField.value.split("-");
        const details = [
            ["Serviço", serviceLabels[service]],
            ["Transporte", transportLabels[transport]],
            ["Data", day + "/" + month + "/" + year],
            ["Horário", timeField.value + " (horário do seu dispositivo)"],
            ["Valor", currency.format(rules.preco(service, transport))]
        ];

        confirmedDetails.replaceChildren();
        details.forEach(([label, value]) => {
            const row = document.createElement("div");
            const term = document.createElement("dt");
            const description = document.createElement("dd");
            term.textContent = label;
            description.textContent = value;
            row.append(term, description);
            confirmedDetails.append(row);
        });

        // A confirmação não inclui dados pessoais. O formulário é limpo imediatamente.
        form.reset();
        clearErrors();
        formArea.hidden = true;
        confirmation.hidden = false;
        confirmation.focus();
    }

    // O bloqueio de envio é instalado antes de habilitar os campos.
    form.addEventListener("submit", event => {
        event.preventDefault();
        refreshDate();
        const invalid = [];
        Object.keys(labels).forEach(name => {
            const message = errorFor(name);
            setError(name, message);
            if (message) invalid.push({ name, message });
        });
        if (invalid.length) showErrors(invalid);
        else showConfirmation();
    });

    form.addEventListener("input", event => {
        const name = event.target.name;
        if (!Object.hasOwn(labels, name)) return;
        errors.hidden = true;
        if (event.target.getAttribute("aria-invalid") === "true") setError(name, errorFor(name));
        if (name === "data" && timeField.getAttribute("aria-invalid") === "true") setError("horario", errorFor("horario"));
        if (name === "servico" || name === "transporte") updateSummary();
    });

    form.addEventListener("change", event => {
        if (event.target.name === "servico" || event.target.name === "transporte") updateSummary();
        if (event.target.name === "data" || event.target.name === "horario") refreshDate();
    });
    form.addEventListener("focusin", refreshDate);
    form.addEventListener("reset", () => {
        window.setTimeout(() => {
            clearErrors();
            refreshDate();
            updateSummary();
        }, 0);
    });

    document.getElementById("nova-simulacao").addEventListener("click", () => {
        confirmation.hidden = true;
        confirmedDetails.replaceChildren();
        formArea.hidden = false;
        document.getElementById("nome-cliente").focus();
    });

    function discardData() {
        form.reset();
        clearErrors();
        confirmedDetails.replaceChildren();
        confirmation.hidden = true;
        formArea.hidden = false;
        refreshDate();
        updateSummary();
    }

    window.addEventListener("pagehide", discardData);
    window.addEventListener("pageshow", event => { if (event.persisted) discardData(); });

    // Apenas serviço e transporte podem vir dos links da página de serviços.
    const query = new URLSearchParams(window.location.search);
    ["servico", "transporte"].forEach(name => {
        const option = controlsFor(name).find(field => field.value === query.get(name));
        if (option) option.checked = true;
    });

    form.noValidate = true;
    refreshDate();
    updateSummary();
    fields.disabled = false;
})();
