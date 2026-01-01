import { prisma } from "../config/db.js";
import bcrypt  from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";


const register = async (req, res) => {
  const body = req.body;

  const { name, email, password } = body;

  const isRegister = await prisma.user.findUnique({
    where: { email },
  });

  if (isRegister) {
  return res.status(401).json({ error: "user already registered" });
  }

  // password hassed

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  
  
  
  // vytvořeni uživatele
  
  const user = await prisma.user.create({
      data: { email, name, password: hashedPassword },
    });
    
    
    
    // token generation 
const token = generateToken(user.id , res)


  res.status(200).json({
    status: "success",
    data: {
      user: {
        id: user.id,
        email: email,
        name: name,
      },
      token,
    },
  });
};

const login = async (req,res)=>{
  const { email, password } = req.body;

  // user exist 

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
   return res.status(401).json({
     error: "Invalid email or password",
   });
  }

  // password compare

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  // token generation

  const token = generateToken(user.id, res);

  res.status(200).json({
    status: "Login successfully",
    data: {
      user: {
        id: user.id,
        email: email,
      },
      token,
    },
  });
}



const logout= async (req,res) => {

    res.cookie("jwt","",{
        httpOnly:true,
        expires: new Date(0)
    }   )
    
    res.status(200).json({
        status:"success",
        message:"logged out successfully"
    })

}



export { register, login ,logout};
