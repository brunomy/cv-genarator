import './CreateCv.scss';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { Box, TextField } from '@mui/material';
import { useEffect, useMemo, useState, useRef } from 'react';
import { StyledCard } from '../../Components/Cards';
import CvHeader from './components/CvHeader/CvHeader';

// CreateCv
export default function Index() {
    const [htmlValue, setHtmlValue] = useState('')
    const [status, setStatus] = useState('Carregando template...')
    const { data, setData } = useForm({
      name: '', role: '', phone: '', email: '', address: ''
    });

    const loadTemplate = async () => {
      setStatus('Carregando template...')
      try {
        const response = await fetch('/template.html', { cache: 'no-store' })
        if (!response.ok) throw new Error('template.html não encontrado')
        const text = await response.text()
        if (text.trim().length === 0) throw new Error('template.html vazio')
        setHtmlValue(text.trim() + '\n')
        setStatus('Template carregado')
      } catch (error) {
        setHtmlValue('<!-- Erro ao carregar template.html -->\n')
        setStatus('Falha ao carregar template.html')
      }
    }

    useEffect(() => {
      loadTemplate()
    }, [])

    const normalizeTemplate = (rawHtml) => {
      const parser = new DOMParser()
      const doc = parser.parseFromString(
        `<!doctype html><html><head></head><body>${rawHtml}</body></html>`,
        'text/html'
      )

      const headNodes = []
      const styleNodes = doc.querySelectorAll('style, link[rel="stylesheet"]')
      styleNodes.forEach((node) => {
        headNodes.push(node.outerHTML)
        node.remove()
      })

      return {
        head: headNodes.join('\n'),
        body: doc.body.innerHTML,
      }
    }

    const buildPrintHtml = (normalized) => `<!doctype html>
      <html class="cv_html" lang="pt-br">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Currículo</title>
          ${normalized.head}
          <style>
            @page { size: A4; margin: 0; }
            html.cv_html, body.cv_html { margin: 0; padding: 0; width: 210mm; height: 297mm; overflow: hidden; }
            body.cv_html {
              color: #111;
              font-family: Arial, sans-serif;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .cv_page {
              width: 210mm;
              height: 297mm;
              box-sizing: border-box;
              padding: 20px;
            }
            *{
              box-sizing: border-box;
              margin: 0;
              padding: 0;
              font-family: Arial, sans-serif;

            }
          </style>
        </head>
        <body class="cv_html">
          <div class="cv_page">
            ${normalized.body}
          </div>
        </body>
      </html>`

    const normalizedTemplate = useMemo(
      () => normalizeTemplate(
        CvHeader(data.name, data.role, data.phone, data.email, data.address)
        // htmlValue
      ),
      [data.name, data.role, data.phone, data.email, data.address]
    )

    const [previewHtml, setPreviewHtml] = useState('')

    useEffect(() => {
      setPreviewHtml(buildPrintHtml(normalizedTemplate))
    }, [data]);

    // const previewHtml = useMemo(
    //   () => buildPrintHtml(normalizedTemplate),
    //   [normalizedTemplate]
    // )

    const handleDownload = async () => {
      const iframe = document.createElement('iframe')
      iframe.style.position = 'fixed'
      iframe.style.right = '0'
      iframe.style.bottom = '0'
      iframe.style.width = '0'
      iframe.style.height = '0'
      iframe.style.border = '0'
      iframe.setAttribute('aria-hidden', 'true')
      document.body.appendChild(iframe)

      const doc = iframe.contentWindow?.document
      if (!doc) {
        iframe.remove()
        return
      }

      const normalized = normalizedTemplate
      doc.open()
      doc.write(buildPrintHtml(normalized))
      doc.close()

      const finalize = () => {
        iframe.contentWindow?.focus()
        iframe.contentWindow?.print()
        setTimeout(() => {
          iframe.remove()
        }, 200)
      }

      if (doc.fonts?.ready) {
        doc.fonts.ready.then(() => setTimeout(finalize, 0))
        return
      }

      iframe.onload = () => setTimeout(finalize, 0)
    }

    return (
        <AuthenticatedLayout>
          <Head title="Create CV" />

          <Box component="section" className="create_cv_content">
            <StyledCard className="left">
              <TextField
                label="Nome"
                value={data.name}
                onChange={(event) => setData('name', event.target.value)}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Cargo"
                value={data.role}
                onChange={(event) => setData('role', event.target.value)}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Telefone"
                value={data.phone}
                onChange={(event) => setData('phone', event.target.value)}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Email"
                value={data.email}
                onChange={(event) => setData('email', event.target.value)}
                fullWidth
                margin="normal"
              />
              <TextField
                label="Endereço"
                value={data.address}
                onChange={(event) => setData('address', event.target.value)}
                fullWidth
                margin="normal"
              />
              {/* <textarea
                id="htmlInput"
                spellCheck="false"
                value={htmlValue}
                onChange={(event) => setHtmlValue(event.target.value)}
              /> */}

            </StyledCard>

            <StyledCard className="right">
              <Box className="pdf_preview">
                <IsolatedPreview html={previewHtml} />

                {/* <div className="page-frame" dangerouslySetInnerHTML={{ __html: previewHtml }} /> */}

                {/* <iframe
                  className="page-frame"
                  title="Prévia A4"
                  srcDoc={previewHtml}
                  style={{ width: '210mm' }}
                /> */}
              </Box>
            </StyledCard>


            <button type="button" onClick={loadTemplate}>
              Resetar modelo
            </button>
            <button type="button" className="primary" onClick={handleDownload}>
              Baixar PDF
            </button>
          </Box>
          
        </AuthenticatedLayout>
    );
}

function PreviewPdf() {
  return <></>;
}

function IsolatedPreview({ html }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.innerHTML = '';

    const style = document.createElement('style');
    style.textContent = `
      :host { display: block; }
      .page-frame { all: initial; display: block; }
    `;
    root.appendChild(style);

    const wrapper = document.createElement('div');
    wrapper.className = 'page-frame';
    wrapper.innerHTML = html;
    root.appendChild(wrapper);
  }, [html]);

  return (
    <Box className="pdf_preview"
      sx={{
        background: '#eceff3',
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        overflow: 'auto',
        padding: '20px',
        '.page-frame': {
          width: '210mm',
          height: '297mm',
          border: '1px solid #cfd4dc',
          background: '#fff',
          boxShadow: '0 1px 2px rgba(16, 24, 40, 0.08), 0 10px 30px rgba(16, 24, 40, 0.15)',
          zoom: 0.7,
          transformOrigin: 'top center',
          display: 'block',
          overflow: 'hidden',
        }
      }}
    >
      <div className='page-frame' ref={hostRef} />
    </Box>
  );
}