// Auto Layout Auto-Namer Plugin
// Renames selected frames based on Auto Layout direction

console.log("🔵 Plugin iniciado - aguardando seleção...");

// Função para renomear um node baseado no Auto Layout
function renameNode(node) {
  if (node.type === "FRAME" || node.type === "COMPONENT" || node.type === "COMPONENT_SET") {
    if (node.layoutMode !== "NONE") {
      // Só renomeia se o nome começar com "Frame" (preserva nomes já customizados)
      if (!node.name.startsWith("Frame")) {
        console.log(`⏭️ Nome "${node.name}" não começa com "Frame", preservando nome original`);
        return false;
      }

      let newName = "";

      if (node.layoutMode === "HORIZONTAL") {
        newName = "Auto Layout Horizontal";
      } else if (node.layoutMode === "VERTICAL") {
        newName = "Auto Layout Vertical";
      } else {
        newName = "Auto Layout Grid";
      }

      // Só renomeia se o nome for diferente (evita loop infinito)
      if (node.name !== newName) {
        console.log(`✏️ Renomeando: "${node.name}" → "${newName}"`);
        node.name = newName;
        console.log(`✅ Renomeado com sucesso!`);
        return true;
      } else {
        console.log(`⏭️ Nome já está correto, pulando renomeação`);
        return false;
      }
    }
  }
  return false;
}

// Função recursiva para varrer todos os subcomponentes
function renameAllChildren(node, depth = 0) {
  const indent = "  ".repeat(depth);
  console.log(`${indent}🔍 Verificando filhos de: ${node.type} - "${node.name}"`);

  let renamedCount = 0;

  // Renomeia o próprio node se tiver Auto Layout
  if (renameNode(node)) {
    renamedCount++;
  }

  // Se o node tem filhos, percorre recursivamente
  if ('children' in node && node.children.length > 0) {
    console.log(`${indent}📂 Encontrados ${node.children.length} filhos`);

    for (const child of node.children) {
      renamedCount += renameAllChildren(child, depth + 1);
    }
  }

  return renamedCount;
}

figma.on("selectionchange", () => {
  console.log("🟢 Evento selectionchange disparado");

  const node = figma.currentPage.selection[0];

  if (!node) {
    console.log("⚪ Nenhum node selecionado");
    return;
  }

  console.log(`📦 Node selecionado: ${node.type} - "${node.name}"`);

  // Se for um frame, componente ou component set, varre todos os filhos recursivamente
  if (node.type === "FRAME" || node.type === "COMPONENT" || node.type === "COMPONENT_SET") {
    console.log(`🎯 ${node.type} detectado - varrendo todos os filhos recursivamente...`);
    const totalRenamed = renameAllChildren(node);
    console.log(`✨ Total de ${totalRenamed} node(s) renomeado(s)`);

    if (totalRenamed === 0) {
      console.log(`ℹ️ Nenhum node precisou ser renomeado`);
    }
  } else {
    console.log(`⏭️ Tipo de node não suportado: ${node.type}`);
  }
});

// Keep plugin running to listen for selection changes (silently in background)
console.log("✅ Plugin ativo e escutando mudanças de seleção (rodando em background)");

