import BookDetail from "@/components/client/book/book.detail";
import BookLoader from "@/components/client/book/book.loader";
import { getBookByIdAPI } from "@/services/api";
import { App } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Book = () => {
  const { id } = useParams();
  const { notification } = App.useApp();
  const [currentBook, setCurrentBook] = useState<IBookTable | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchBookById = async () => {
      try {
        setIsLoading(true);
        if (id) {
          const res = await getBookByIdAPI(id);
          if (res && res.data) {
            setCurrentBook(res.data);
          } else {
            notification.error({
              message: "Đã có lỗi xảy ra",
              description: res?.message || "Không thể lấy dữ liệu sách",
            });
          }
        }
      } catch (error: any) {
        notification.error({
          message: "Lỗi hệ thống",
          description: error.message || "Vui lòng thử lại sau",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookById();
  }, [id]);

  return (
    <div>
      {isLoading ? <BookLoader /> : <BookDetail currentBook={currentBook} />}
    </div>
  );
};

export default Book;
