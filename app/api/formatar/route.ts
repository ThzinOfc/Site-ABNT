import { NextResponse } from "next/server";
import mammoth from "mammoth";
import { generateText } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak } from "docx";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY, 
});

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const arquivo = formData.get("arquivo") as File;
    
    const nome = formData.get("nome") as string;
    const instituicao = formData.get("instituicao") as string;
    const curso = formData.get("curso") as string;
    const titulo = formData.get("titulo") as string;
    const subtitulo = formData.get("subtitulo") as string;
    const tipoTrabalho = formData.get("tipoTrabalho") as string;
    const orientador = formData.get("orientador") as string;
    const cidade = formData.get("cidade") as string;
    const ano = formData.get("ano") as string;
    // CAPTURA A FONTE ESCOLHIDA (Arial por padrão caso dê erro)
    const fonte = (formData.get("fonte") as string) || "Arial";

    if (!arquivo) return NextResponse.json({ erro: "Nenhum ficheiro" }, { status: 400 });

    const arrayBuffer = await arquivo.arrayBuffer();
    const { value: textoExtraido } = await mammoth.extractRawText({ buffer: Buffer.from(arrayBuffer) });

    // 1. IA foca apenas em corrigir e limpar o texto
    const { text: respostaIA } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      prompt: `Atue como revisor acadêmico. Corrija a ortografia e gramática do texto abaixo. 
      Mantenha o tom formal. Não adicione NADA além do texto corrigido (sem saudações ou notas).
      
      TEXTO: ${textoExtraido}`,
    });

    const paragrafosIA = respostaIA.split('\n').filter(p => p.trim() !== '');
    const paragrafosFormatados = paragrafosIA.map(texto => 
      new Paragraph({
        text: texto.trim(),
        alignment: AlignmentType.JUSTIFIED,
        spacing: { line: 360 },
        indent: { firstLine: 709 },
      })
    );

    // 2. Montagem do Documento com a FONTE DINÂMICA
    const doc = new Document({
      styles: { 
        default: { 
          document: { 
            run: { 
              font: fonte, // APLICA A FONTE ESCOLHIDA (Arial ou Times New Roman)
              size: 24    // Tamanho 12pt
            } 
          } 
        } 
      },
      sections: [{
        properties: { page: { margin: { top: 1701, left: 1701, bottom: 1134, right: 1134 } } },
        children: [
          // CAPA
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: instituicao.toUpperCase(), bold: true }), new TextRun({ text: "\n" + curso.toUpperCase(), break: 1 })] }),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2800 }, children: [new TextRun({ text: nome.toUpperCase() })] }),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 3600 }, children: [new TextRun({ text: titulo.toUpperCase(), bold: true }), ...(subtitulo ? [new TextRun({ text: "\n" + subtitulo, break: 1 })] : [])] }),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 4800 }, children: [new TextRun({ text: cidade, bold: true }), new TextRun({ text: "\n" + ano, bold: true, break: 1 }), new PageBreak()] }),

          // FOLHA DE ROSTO
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: nome.toUpperCase() })] }),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 3600, after: 1200 }, children: [new TextRun({ text: titulo.toUpperCase(), bold: true })] }),
          new Paragraph({ alignment: AlignmentType.JUSTIFIED, indent: { left: 4536 }, spacing: { line: 240 }, children: [
            new TextRun({ text: `${tipoTrabalho} apresentado ao curso de ${curso} da ${instituicao} como requisito para avaliação.`, size: 20 }),
            ...(orientador ? [new TextRun({ text: `\n\nOrientador(a): ${orientador}`, size: 20, break: 1 })] : []),
          ]}),
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 3600 }, children: [new TextRun({ text: cidade, bold: true }), new TextRun({ text: "\n" + ano, bold: true, break: 1 }), new PageBreak()] }),

          // SUMÁRIO
          new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 720 }, children: [new TextRun({ text: "SUMÁRIO", bold: true })] }),
          new Paragraph({ children: [
            new TextRun({ text: "1 INTRODUÇÃO ..................................................................................... 4" }),
            new TextRun({ text: "\n2 DESENVOLVIMENTO .................................................................... 5", break: 1 }),
            new TextRun({ text: "\nREFERÊNCIAS ..................................................................................... 6", break: 1 }),
            new PageBreak()
          ] }),

          // TEXTO
          ...paragrafosFormatados,
          
          // REFERÊNCIAS
          new Paragraph({ alignment: AlignmentType.CENTER, pageBreakBefore: true, spacing: { after: 720 }, children: [new TextRun({ text: "REFERÊNCIAS", bold: true })] }),
          new Paragraph({ alignment: AlignmentType.LEFT, spacing: { line: 240 }, children: [
            new TextRun({ text: "[Insira suas referências bibliográficas aqui seguindo a NBR 6023]", color: "999999" })
          ] }),
        ],
      }],
    });

    const bufferWord = await Packer.toBuffer(doc);
    return new NextResponse(new Uint8Array(bufferWord), {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="Trabalho_ABNT_${nome.replace(/\s+/g, "_")}.docx"`,
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
    });

  } catch (error) {
    console.error("Erro:", error);
    return NextResponse.json({ erro: "Erro ao formatar." }, { status: 500 });
  }
}