import "dotenv/config";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const connectionString =
  process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/postgres";
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.certificate.deleteMany();
  await prisma.assessmentResult.deleteMany();
  await prisma.question.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.course.deleteMany();
  await prisma.jobApplication.deleteMany();
  await prisma.job.deleteMany();
  await prisma.employerProfile.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash("password123", 12);

  await prisma.user.create({
    data: {
      email: "student@skillbridge.com",
      name: "Demo Student",
      password: hashedPassword,
      role: "STUDENT",
      studentProfile: {
        create: {
          bio: "Learning full-stack development",
          location: "Addis Ababa",
          skills: ["React", "JavaScript", "Tailwind"],
        },
      },
    },
  });

  const employerUser = await prisma.user.create({
    data: {
      email: "employer@techcorp.com",
      name: "TechCorp Recruiter",
      password: hashedPassword,
      role: "EMPLOYER",
      employerProfile: {
        create: {
          companyName: "TechCorp Ethiopia",
          location: "Addis Ababa",
          verified: true,
        },
      },
    },
    include: { employerProfile: true },
  });

  const reactCourse = await prisma.course.create({
    data: {
      title: "Frontend Development with React",
      description: "Learn React, Tailwind, TypeScript.",
      language: "en",
      lessons: {
        create: [
          {
            title: "Introduction to React",
            content: "React is a library for building UIs.",
            order: 1,
            videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          },
          {
            title: "Components & Props",
            content: "Components are reusable pieces.",
            order: 2,
            videoUrl: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
          },
        ],
      },
    },
  });

  if (employerUser.employerProfile) {
    await prisma.job.create({
      data: {
        employerId: employerUser.employerProfile.id,
        title: "Frontend Developer",
        description: "Join our team to build amazing web apps.",
        location: "Addis Ababa",
        type: "FULL_TIME",
        requiredSkills: ["React", "TypeScript", "Tailwind"],
        isActive: true,
      },
    });
  }

  await prisma.assessment.create({
    data: {
      course: { connect: { id: reactCourse.id } },
      title: "React Fundamentals",
      description: "Test your React knowledge",
      passingScore: 70,
      questions: {
        create: [
          {
            text: "What is React?",
            type: "MULTIPLE_CHOICE",
            options: [
              { text: "A backend framework", isCorrect: false },
              { text: "A JavaScript library for UIs", isCorrect: true },
              { text: "A database", isCorrect: false },
            ],
            points: 10,
            order: 1,
          },
        ],
      },
    },
  });

  console.log("✅ Database seeded");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
