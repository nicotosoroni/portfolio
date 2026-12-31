const LOCALE = 'es-AR';

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'ARS',
});

const percentFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'percent',
  maximumFractionDigits: 1,
});

// Una fecha sin hora ("2026-03-15") se interpreta en UTC. Hay que mostrarla
// en UTC para que no retroceda un día en husos horarios negativos.
const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: 'long',
  timeZone: 'UTC',
});

interface OrderSummaryProps {
  price: number;
  /** Proporción entre 0 y 1: 0.15 equivale a 15% */
  discountRate: number;
  /** Fecha ISO sin hora: "2026-03-15" */
  deliveryDate: string;
}

const OrderSummary = ({
  price,
  discountRate,
  deliveryDate,
}: OrderSummaryProps) => {
  const finalPrice = price * (1 - discountRate);

  return (
    <dl>
      <dt>Precio de lista</dt>
      <dd>{currencyFormatter.format(price)}</dd>

      <dt>Descuento</dt>
      <dd>{percentFormatter.format(discountRate)}</dd>

      <dt>Precio final</dt>
      <dd>{currencyFormatter.format(finalPrice)}</dd>

      <dt>Entrega</dt>
      <dd>
        <time dateTime={deliveryDate}>
          {dateFormatter.format(new Date(deliveryDate))}
        </time>
      </dd>
    </dl>
  );
};

export default OrderSummary;
