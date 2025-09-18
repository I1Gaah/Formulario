let cnpj = document.getElementById("cnpj")

cnpj.addEventListener("input", () => {
    let CNPJ = document.getElementById("cnpj").value
    CNPJ = CNPJ.slice(0,18)
    document.getElementById("cnpj").value = CNPJ

    if (CNPJ[2] != "."){
        if (CNPJ[2] != undefined){
            document.getElementById("cnpj").value = CNPJ.slice(0,2)+"."+CNPJ[2]
        }
    }
})

let cep = document.getElementById("cep")

cep.addEventListener("input", () => {
    let CEP = document.getElementById("cep").value
    CEP = CEP.slice(0,10)
    document.getElementById("cep").value = CEP

    if (CEP[2] != "."){
        if (CEP[2] != undefined){
            document.getElementById("cep").value = CEP.slice(0,2) + "." + CEP[2]
        }
    }
    if (CEP[6] != "-"){
        if (CEP[6] != undefined){
            document.getElementById("cep").value = CEP.slice(0,6) + "-" + CEP[6]
        }
    }
})

let cpf = document.getElementById("cpf")

cpf.addEventListener("input", () => {
    let CPF = document.getElementById("cpf").value
    CPF = CPF.slice(0,14)
    document.getElementById("cpf").value = CPF

    if (CPF[3] != "."){
        if (CPF[3] != undefined){
            document.getElementById("cpf").value = CPF.slice(0,3) + "." + CPF[3]
        }
    }
    if (CPF[7] != "."){
        if (CPF[7] != undefined){
            document.getElementById("cpf").value = CPF.slice(0,7) + "." + CPF[7]
        }
    }
    if (CPF[11] != "-"){
        if (CPF[11] != undefined){
            document.getElementById("cpf").value = CPF.slice(0,11) + "-" + CPF[11]
        }
    }
})

let tel = document.getElementById("telefone")

tel.addEventListener("input", () => {
    let TEL = document.getElementById("telefone").value
    TEL = TEL.slice(0,15)
    document.getElementById("telefone").value = TEL

    if (TEL[0] != "("){
        if (TEL[0] != undefined){
            document.getElementById("telefone").value = "(" + TEL[0]
        }
    }
    if (TEL[3] != ")"){
        if (TEL[3] != undefined){
            document.getElementById("telefone").value = TEL.slice(0,3) + ") " + TEL[3]
        }
    }
    if (TEL[6] != " "){
        if (TEL[6] != undefined){
            document.getElementById("telefone").value = TEL.slice(0,6) + " " + TEL[6]
        }
    }
    if (TEL[11] != "-"){
        if (TEL[11] != undefined){
            document.getElementById("telefone").value = TEL.slice(0,11) + "-" + TEL[11]
        }
    }
})

let cod = document.getElementById("codigo")

cod.addEventListener("input", () => {
    let COD = document.getElementById("codigo").value
    COD = COD.slice(0,23)
    document.getElementById("codigo").value = COD

    if (COD[2] != "_"){
        if (COD[2] != undefined){
            document.getElementById("codigo").value = COD.slice(0,2) + "_" + COD[2]
        }
    }
    if (COD[5] != "/"){
        if (COD[5] != undefined){
            document.getElementById("codigo").value = COD.slice(0,5) + "//" + COD[5]
        }
    }
    if (COD[10] != "-"){
        if (COD[10] != undefined){
            document.getElementById("codigo").value = COD.slice(0,10) + "-" + COD[10]
        }
    }
    if (COD[14] != "."){
        if (COD[14] != undefined){
            document.getElementById("codigo").value = COD.slice(0,14) + "." + COD[14]
        }
    }
    if (COD[16] != "."){
        if (COD[16] != undefined){
            document.getElementById("codigo").value = COD.slice(0,16) + "." + COD[16]
        }
    }
})

let botao = document.getElementById("btnEnviar")
let modal = document.getElementById("modal")
let fechar = document.getElementById("fechar")

botao.addEventListener("click", function() {
  modal.showModal()
})

fechar.addEventListener("click", function() {
  modal.close()
})






