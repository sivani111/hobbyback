import hobbymodel from "../models/hobbymodel.js";

const showhobby = async (req, res) => {
  try {
    const products = await hobbymodel.find();
    res.status(200).json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const deletehobby = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await hobbymodel.findByIdAndDelete(id);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
  }
};

const createhobby = async(req,res) => {
  try{
    const body=req.body;
    const result =await hobbymodel.create(body);
    res.status(200).json(result)
  }
  catch(err){
    console.log(err);
  }
};

export { showhobby, deletehobby,createhobby };
