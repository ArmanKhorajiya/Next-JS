import Link from "next/link";
import { z } from "zod";
import Image from "next/image";
const signupSchema = z.object({
  email: z.email(),
  password: z.string().min(0),
});

function createUser(data: FormData) {
  const result = signupSchema;
}

export default function Home() {
  return (
    <main
      style={{
        flex:1,
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
        justifyContent: "center",
        minHeight: "60vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: 35,
          marginBottom: 30,
          color: "black",
        }}
      >
        Home Page
      </h1>

      <Image
        src="https://images.unsplash.com/photo-1796165007449-382524269bf7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        width={200}
        height={500}
        style={{ justifyContent: "center" }}
        alt="Picture of the author"
      />
      <h1
        style={{
          textAlign: "center",
        }}
      >
        My First Next.js Website
      </h1>
      <p
        style={{
          textAlign: "center",
        }}
      >
        I am learning Next.js from scratch.
      </p>
      <Link
        href="/about"
        style={{
          backgroundColor: "green",
          color: "black",
          padding: "10px 16px",
          borderRadius: "6px",
          textDecoration: "none",
          textAlign: "center",
        }}
      >
        Go To About Page
      </Link>
    </main>
  );
}
