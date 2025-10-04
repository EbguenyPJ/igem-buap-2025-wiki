import { useEffect } from "react";

export function Attributions() {
  useEffect(() => {
    // iframe height listener script
    const iframe = document.getElementById('igem-attribution-form') as HTMLIFrameElement;
    
    if (iframe) {
      const handleResize = () => {
        try {
          const iframeDocument = iframe.contentDocument || iframe.contentWindow?.document;
          if (iframeDocument) {
            const height = Math.max(
              iframeDocument.body.scrollHeight,
              iframeDocument.body.offsetHeight,
              iframeDocument.documentElement.clientHeight,
              iframeDocument.documentElement.scrollHeight,
              iframeDocument.documentElement.offsetHeight
            );
            iframe.style.height = height + 'px';
          }
        } catch (e) {
          // Cross-origin restrictions, use default height
          iframe.style.height = '800px';
        }
      };

      // Set initial height
      handleResize();

      // Listen for iframe load
      iframe.addEventListener('load', handleResize);
      
      // Cleanup
      return () => {
        iframe.removeEventListener('load', handleResize);
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <script type="text/javascript">
        {/* iframe height listener script */}
      </script>
      <iframe
        style={{ width: '100%' }}
        id="igem-attribution-form"
        src="https://teams.igem.org/wiki/5575/attributions"
        title="iGEM Attributions"
        frameBorder="0"
      />
    </div>
  );
}