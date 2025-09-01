import { Card, CardContent } from "@/components/ui/card";
import { cvJuan } from "@/assets/pdf";

export function Notebook() {
  return (
    <div className="mx-auto mt-24 mb-20 max-w-6xl">
      <h1 className="font-Poppins mb-10 text-center text-4xl font-bold text-primary">
        Notebook
      </h1>

      {/* PDF viewer */}
      <Card className="border border-gray-200 rounded-2xl overflow-hidden">
        <CardContent className="p-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="w-full h-[80vh] flex justify-center">
            <iframe
              src={cvJuan}
              title="PDF Viewer"
              className="w-full h-full rounded-xl"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
