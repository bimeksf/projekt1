import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  // verify movie exist
  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({ error: "movie not found" });
  }

  // check if already added

  const existingInWatchlist = await prisma.wachlistItem.findUnique({
    where: { userId_movieId:{
        userId:req.user.id,
        movieId:movieId
    } },
  });

  if (existingInWatchlist) {
    return res.status(400).json({ error: "movie already in watchlist" });
  }

  const wachlistItem = await prisma.wachlistItem.create({
    data:{
        userId : req.user.id,
        movieId,
        status: status || "PLANNED",
        rating,
        notes        
    }
  })

  res.status(201).json({
    status:"success",
    data:{
       wachlistItem

    }
  })

};


const removeFromWatchlist = async (req, res) => {
  
  const watchlistItem = await prisma.wachlistItem.findUnique({
    where: {id: req.params.id}
  })

  if(!watchlistItem){
    return res.status(404).json({error:"Item not found"})
  }


  /// je to vlastin watch listu ??
if(watchlistItem.userId !== req.user.id){
    return res.status(403).json({ error: "Not allowed to update watchlist item" });
}



     await prisma.wachlistItem.delete({
    
      where:{id:req.params.id}
    });

    res.status(200).json({
      status: "succes",
      message:"Movie removed succesfully"
    });
  
  
  
  
  }
const updateWatchlistItem = async (req, res) => {
const { status, rating, notes } = req.body;

// Find watchlist item and verify ownership
const watchlistItem = await prisma.watchlistItem.findUnique({
  where: { id: req.params.id },
});

if (!watchlistItem) {
  return res.status(404).json({ error: "Watchlist item not found" });
}

// Ensure only owner can update
if (watchlistItem.userId !== req.user.id) {
  return res
    .status(403)
    .json({ error: "Not allowed to update this watchlist item" });
}

// Build update data
const updateData = {};
if (status !== undefined) updateData.status = status.toUpperCase();
if (rating !== undefined) updateData.rating = rating;
if (notes !== undefined) updateData.notes = notes;

// Update watchlist item
const updatedItem = await prisma.watchlistItem.update({
  where: { id: req.params.id },
  data: updateData,
});

res.status(200).json({
  status: "success",
  data: {
    watchlistItem: updatedItem,
  },
});




};
    

export { addToWatchlist, removeFromWatchlist, updateWatchlistItem };