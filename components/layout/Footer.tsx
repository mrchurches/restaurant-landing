import { MapPin, Clock, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="location" className="bg-bn-dark text-bn-light py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-start gap-3">
            <MapPin className="text-bn-accent shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-medium mb-2">Ubicación</h4>
              <p className="text-bn-muted text-sm">
                Av. Principal 1234
                <br />
                Ciudad Autónoma, CP 1000
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="text-bn-accent shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-medium mb-2">Horarios</h4>
              <p className="text-bn-muted text-sm">
                Lun - Jue: 12:00 - 23:00
                <br />
                Vie - Sab: 12:00 - 01:00
                <br />
                Dom: 12:00 - 22:00
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="text-bn-accent shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-medium mb-2">Contacto</h4>
              <p className="text-bn-muted text-sm">
                +54 11 1234-5678
                <br />
                info@burgernation.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-bn-body pt-8 text-center">
          <p className="text-bn-muted text-sm">
            Marca ficticia · Proyecto conceptual
          </p>
        </div>
      </div>
    </footer>
  );
}
