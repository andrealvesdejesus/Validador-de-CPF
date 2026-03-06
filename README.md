<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Validador de CPF</title>
 <script src= "script.js" defer> </script>
<style>
        body { font-family: sans-serif; display: flex; justify-content: center; padding-top: 50px; }
        .caixa { border: 1px solid #a12424; padding: 20px; border-radius: 8px; width: 300px; }
        input { width: 100%; padding: 8px; margin: 10px 0; box-sizing: border-box; }
        button { width: 100%; padding: 10px; cursor: pointer; background: #e4dfdf; color: rgb(35, 177, 73); border: none; }
        #mensagem { margin-top: 15px; font-weight: bold; text-align: center; }
    </style>
</head>

<body>
   <div class="caixa">
    <h3>Validar CPF</h3>
    <input type="text" id="campoCpf" placeholder="Digite apenas os 11 números" maxlength="11">
    
    <button onclick="validar()">Verificar</button>

    <p id="mensagem"></p>
</div>
</body>
</html>
