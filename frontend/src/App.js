import React, { useState } from 'react';
import { Container, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button } from '@mui/material';

function App() {
  const [recommendations, setRecommendations] = useState([]); // store backend results
  const [favorites, setFavorites] = useState([]);

  // Function to send uploaded image to backend
  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/recommend", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setRecommendations(data.recommendations); // backend sends list of items
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };

  const toggleFavorite = (item) => {
    if (favorites.includes(item.id)) {
      setFavorites(favorites.filter((id) => id !== item.id));
    } else {
      setFavorites([...favorites, item.id]);
    }
  };

  return (
    <Container sx={{ marginTop: 5 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Fashion Recommender
      </Typography>

      {/* File upload input */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => uploadImage(e.target.files[0])}
        />
      </div>

      {/* Recommendations grid */}
      <Grid container spacing={3}>
        {recommendations.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              <CardMedia
                component="img"
                height="150"
                image={item.imageURL}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant={favorites.includes(item.id) ? "contained" : "outlined"}
                  onClick={() => toggleFavorite(item)}
                >
                  {favorites.includes(item.id) ? "Unfavorite" : "Favorite"}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;
