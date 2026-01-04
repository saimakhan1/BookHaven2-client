import axios from "axios";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import DarkLight from "../DarkLight/DarkLight";

const Charts = () => {
  const [ratingData, setRatingData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          "https://the-book-haven-server-rose.vercel.app/all-books"
        );

        const books = res.data;

        // Initialize rating counts
        const ratingCount = {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
        };

        // Count ratings
        books.forEach((book) => {
          const rating = Math.round(book.rating);
          if (ratingCount[rating] !== undefined) {
            ratingCount[rating]++;
          }
        });

        // Format data for chart
        const formattedData = Object.keys(ratingCount).map((key) => ({
          rating: `${key} ⭐`,
          count: ratingCount[key],
        }));

        setRatingData(formattedData);
      } catch (error) {
        console.error("Failed to load chart data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  // Loader
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <div className="w-12 h-12 border-4 border-t-indigo-600 border-gray-300 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
        <DarkLight></DarkLight>

      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        📊 Book Ratings Distribution
      </h2>

      {/* Chart Card */}
      <div className="bg-white dark:bg-gray-900 shadow-lg rounded-xl p-6">

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={ratingData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="rating" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  );
};

export default Charts;
