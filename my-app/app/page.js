import Image from "next/image";

export default function Home() {

  return (
    <div className="container">
      <h1>
        Bem-vindo à biblioteca do ifpb!
      </h1>

      <Image
      src="/LogoIFPB.png"
      alt="logo ifpb "
      width={200}
      height={300}
      />
      <p>
        Explore nossa coleção de livros, artigos e recursos digitais.
      </p>
    </div>
  );
}

