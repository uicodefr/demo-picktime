type ViewProps = {
  readonly params: { readonly slug: string };
};

export default function View({ params }: ViewProps) {
  return (
    <div>
      <h1>View</h1>
      <h2>{params.slug}</h2>
    </div>
  );
}
