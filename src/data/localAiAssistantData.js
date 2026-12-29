export const AI_ASSISTANT_REPO_URL = 'https://github.com/Harish-kumar99/ai-assistant'

export const architectureNodes = {
  U: {
    id: 'U',
    label: 'User',
    group: 'entry',
    module: 'Browser / CLI',
    summary:
      'Submits prompts or document questions and switches between Normal Chat and Document Q&A.',
  },
  UI: {
    id: 'UI',
    label: 'Streamlit UI',
    group: 'entry',
    module: 'app.py',
    summary:
      'Web UI with mode toggle, SQLite conversation sidebar, and live token streaming.',
  },
  NC: {
    id: 'NC',
    label: 'Conversation Manager',
    group: 'chat',
    module: 'chatbot/conversation_manager.py',
    summary:
      'Manages Normal Chat state with SYSTEM_PROMPT and syncs messages to SQLite.',
  },
  OC: {
    id: 'OC',
    label: 'Ollama Client',
    group: 'chat',
    module: 'chatbot/ollama_client.py',
    summary:
      'Calls ollama.chat(model="gemma3:1b", stream=True, temperature=0.7) locally.',
  },
  GEM: {
    id: 'GEM',
    label: 'Gemma 3:1B',
    group: 'llm',
    module: 'Local Ollama (gemma3:1b)',
    summary:
      'Central local LLM serving both Normal Chat and Document Q&A with distinct prompts and context.',
  },
  RESP: {
    id: 'RESP',
    label: 'Streamed Response',
    group: 'chat',
    module: 'app.py · stream_to_ui()',
    summary:
      'Renders streamed token chunks incrementally in the chat UI.',
  },
  RAG: {
    id: 'RAG',
    label: 'RAG Pipeline',
    group: 'rag',
    module: 'chatbot/rag.py · ask_question()',
    summary:
      'Handles follow-up topic enrichment, ChromaDB retrieval, threshold gating (<= 0.9), and grounded prompting.',
  },
  PDF: {
    id: 'PDF',
    label: 'PDF Document',
    group: 'ingest',
    module: 'sample.pdf / local PDFs',
    summary:
      'Local PDF knowledge source ingested offline into ChromaDB.',
  },
  EXT: {
    id: 'EXT',
    label: 'PyMuPDF Extraction',
    group: 'ingest',
    module: 'chatbot/pdf_reader.py',
    summary:
      'Extracts PDF text page by page using pymupdf.',
  },
  CH: {
    id: 'CH',
    label: 'Heading-aware Chunking',
    group: 'ingest',
    module: 'chatbot/text_chunker.py',
    summary:
      'Splits text by headings and sentence boundaries into chunks up to 500 characters.',
  },
  EMB: {
    id: 'EMB',
    label: 'Nomic Embeddings',
    group: 'ingest',
    module: 'chatbot/embedding.py',
    summary:
      'Generates vector embeddings using ollama.embed(model="nomic-embed-text").',
  },
  VS: {
    id: 'VS',
    label: 'ChromaDB',
    group: 'vector',
    module: 'chatbot/vector_store.py (./chroma_db)',
    summary:
      'Persistent vector store for document chunk embeddings and similarity search.',
  },
  QE: {
    id: 'QE',
    label: 'Question Embedding',
    group: 'rag',
    module: 'chatbot/rag.py → embedding.py',
    summary:
      'Embeds the current question (prefixed with previous user question on follow-ups) via nomic-embed-text.',
  },
  RET: {
    id: 'RET',
    label: 'Retrieved Chunks',
    group: 'rag',
    module: 'chatbot/rag.py · limit=5',
    summary:
      'Top-5 nearest chunks from ChromaDB, rejected if distances[0] > 0.9.',
  },
  PROMPT: {
    id: 'PROMPT',
    label: 'Context + Question Prompt',
    group: 'rag',
    module: 'chatbot/rag.py',
    summary:
      'Builds a strict context-only system prompt with retrieved sections and current question.',
  },
  DB: {
    id: 'DB',
    label: 'SQLite',
    group: 'persistence',
    module: 'chatbot/database.py (chatbot.db)',
    summary:
      'Persists Normal Chat and Document Q&A conversations and message history.',
  },
}

export const architectureExplanations = [
  {
    id: 'normal-chat',
    title: 'Normal Chat Flow',
    accent: 'chat',
    flow: 'User Input → Conversation Manager → Ollama Client → Gemma 3:1B → Streamed Response',
  },
  {
    id: 'document-qa',
    title: 'Document Q&A Flow',
    accent: 'rag',
    flow: 'Document Ingestion → Chunking → Nomic Embeddings → ChromaDB → Query Embedding → Similarity Search → Context Prompt → Gemma 3:1B',
  },
  {
    id: 'persistence',
    title: 'Persistence Layer',
    accent: 'persistence',
    flow: 'SQLite (chatbot.db) stores conversation modes and message history',
  },
]
