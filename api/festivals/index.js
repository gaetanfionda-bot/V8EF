import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res){
  if(req.method === 'GET'){
    const data = await prisma.festival.findMany();
    return res.status(200).json(data);
  }
  if(req.method === 'POST'){
    const fest = await prisma.festival.create({ data: req.body });
    return res.status(200).json(fest);
  }
  if(req.method === 'PUT'){
    const fest = await prisma.festival.update({
      where: { id: req.body.id },
      data: req.body
    });
    return res.status(200).json(fest);
  }
  if(req.method === 'DELETE'){
    await prisma.festival.delete({ where:{ id:req.body.id }});
    return res.status(200).json({ok:true});
  }
}
