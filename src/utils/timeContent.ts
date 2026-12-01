interface Props {
  date: Date;
}

const shortFormatter = new Intl.DateTimeFormat('es-ES', {
  weekday: 'short',
  year: '2-digit',
  month: 'numeric',
  day: 'numeric',
});

const longFormatter = new Intl.DateTimeFormat('es-ES', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export const dateShort = ({ date }: Props) => shortFormatter.format(date);

export const dateLong = ({ date }: Props) => longFormatter.format(date);
