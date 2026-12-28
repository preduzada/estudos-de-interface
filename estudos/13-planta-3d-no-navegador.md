# Planta 3D navegável no navegador

Resumo de dois estudos de 20/11/2026 (auditoria: 28 itens, 21 confirmados, 2 corrigidos, 5 rebaixados).

- **Dados antes da malha:** um JSON em milímetros é a fonte única. Dele saem o 3D, a planta 2D e as elevações SVG/PDF. Paredes por segmentos, sem CSG.
- **Base:** three.js + React Three Fiber. Fixe a versão.
- **Cor fiel de imagem na parede:** `MeshBasicMaterial`, sRGB e `toneMapped=false`. Com pós-processamento, render target ou WebGPU, o `toneMapped` é ignorado.
- **Ferramentas de planta:** fita métrica com encaixe hierárquico, cotas automáticas, pinos, camadas, vistas ortográficas, corte por `clippingPlanes`, desfazer com zundo.
- **Andar:** PointerLock + cápsula BVH no PC; joystick no celular; recast para clicar e ir. No óculos, teleporte e giro em passos de 30/45/90°.
- **Exportar para gráfica:** SVG com largura e altura em mm; jsPDF + svg2pdf.js.
- **Prontos para comparar:** Pascal Editor (código aberto, tem MCP), pCon.planner, Homestyler. São feitos para móveis, não para posicionar imagem em medida exata.
- **IA de mundo 3D** serve para conceito, não para medida.
- **MCP do Blender** roda Python sem isolamento: use o modo seguro e salve antes.
- Desempenho em cada máquina não foi testado.
