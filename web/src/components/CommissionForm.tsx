import React, { useEffect, useState } from 'react';
import { CollectionItem } from '../types';
import { CheckCircle2, Clock } from 'lucide-react';
import { Container } from './ui/Container';
import { Button } from './ui/Button';

interface CommissionFormProps {
  preselectedItem?: CollectionItem | null;
  onClearPreselection?: () => void;
}

export const CommissionForm: React.FC<CommissionFormProps> = ({
  preselectedItem,
  onClearPreselection,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Azulejo o mural');
  const [quantity, setQuantity] = useState(1);
  const [dimensions, setDimensions] = useState('15 x 15 cm');
  const [details, setDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [commissionRef, setCommissionRef] = useState('');

  useEffect(() => {
    if (!preselectedItem) return;
    if (preselectedItem.category === 'azulejos') setProjectType('Azulejo o mural');
    else if (preselectedItem.category === 'mascotas') setProjectType('Retrato de mascota');
    else if (preselectedItem.category === 'utilitaria') setProjectType('Pieza utilitaria');
    else if (preselectedItem.category === 'marcas') setProjectType('Diseño para marca o local');
    setDetails(`Interesado en la obra: ${preselectedItem.title}`);
  }, [preselectedItem]);

  const calculateEstimates = () => {
    let basePricePerUnit = 45;
    let weeksPerUnit = 2;

    if (projectType === 'Azulejo o mural') {
      basePricePerUnit = 45;
      weeksPerUnit = 2;
    } else if (projectType === 'Retrato de mascota') {
      basePricePerUnit = 85;
      weeksPerUnit = 2.5;
    } else if (projectType === 'Pieza utilitaria') {
      basePricePerUnit = 38;
      weeksPerUnit = 1.5;
    } else if (projectType === 'Diseño para marca o local') {
      basePricePerUnit = 120;
      weeksPerUnit = 3;
    }

    return {
      totalEstPrice: Math.round(basePricePerUnit * quantity),
      totalEstWeeks: Math.max(2, Math.round(weeksPerUnit + Math.log2(quantity))),
    };
  };

  const { totalEstPrice, totalEstWeeks } = calculateEstimates();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setCommissionRef(`YRK-${Math.floor(100000 + Math.random() * 900000)}`);
    setIsSubmitted(true);
  };

  const fieldClass =
    'w-full border border-ink/15 bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink';

  return (
    <section id="encargo" className="bg-ink py-24 text-paper sm:py-32">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-terracotta">
              Encargos
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Una pieza pensada para tu espacio.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70">
              Cuéntanos la idea: un mural, un retrato, vajilla o la identidad de un local. Respondemos en 24–48 h con propuesta y presupuesto orientativo.
            </p>
            <dl className="mt-10 space-y-4 text-sm text-paper/70">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-paper/40">Plazo habitual</dt>
                <dd className="mt-1">2 a 6 semanas de taller, según formato</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-paper/40">Envíos</dt>
                <dd className="mt-1">Península Ibérica, embalaje de protección</dd>
              </div>
            </dl>
          </div>

          <div className="bg-paper p-6 text-ink sm:p-10 lg:col-span-7">
            {preselectedItem && (
              <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-4 text-sm">
                <span>
                  Pieza: <strong>{preselectedItem.title}</strong>
                </span>
                <button type="button" onClick={onClearPreselection} className="text-terracotta cursor-pointer">
                  Cambiar
                </button>
              </div>
            )}

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    Nombre
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`${fieldClass} mt-2`}
                    />
                  </label>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    Email
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`${fieldClass} mt-2`}
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    Tipo
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className={`${fieldClass} mt-2`}
                    >
                      <option>Azulejo o mural</option>
                      <option>Retrato de mascota</option>
                      <option>Pieza utilitaria</option>
                      <option>Diseño para marca o local</option>
                    </select>
                  </label>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    Cantidad
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      className={`${fieldClass} mt-2`}
                    />
                  </label>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                    Medidas
                    <input
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      className={`${fieldClass} mt-2`}
                    />
                  </label>
                </div>

                <label className="block text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  Tu idea
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className={`${fieldClass} mt-2`}
                    placeholder="Espacio, colores, referencias..."
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 border border-ink/10 px-4 py-3 text-sm">
                  <span>
                    Orientativo: <strong>~{totalEstPrice} €</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink/60">
                    <Clock className="h-3.5 w-3.5" />
                    ~{totalEstWeeks} semanas
                  </span>
                </div>

                <Button type="submit" className="w-full">
                  Enviar consulta
                </Button>
              </form>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-oxide" />
                <h3 className="mt-4 font-serif text-2xl font-semibold">Consulta recibida</h3>
                <p className="mt-3 text-sm text-ink/70">
                  Referencia <strong>{commissionRef}</strong>. Te escribiremos a {email} con una propuesta.
                </p>
                <Button className="mt-8" onClick={() => setIsSubmitted(false)}>
                  Enviar otra consulta
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
