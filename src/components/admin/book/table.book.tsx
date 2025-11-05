import { deleteBook, getBooksAPI } from "@/services/api";
import { dateRangeValidate } from "@/services/helper";
import {
  CloudUploadOutlined,
  DeleteTwoTone,
  EditTwoTone,
  ExpandAltOutlined,
} from "@ant-design/icons";
import { ActionType, ProColumns, ProTable } from "@ant-design/pro-components";
import { App, Button, Popconfirm } from "antd";
import { useRef, useState } from "react";
import { CSVLink } from "react-csv";
import BookDetail from "./BookDetail";
import CreateBook from "./CreateBook";
import UpdateBook from "./UpdateBook";

interface Paginate {
  current: number;
  pageSize: number;
  pages: number;
  total: number;
}

type TSearch = {
  mainText: string;
  author: string;
  createdAt: string;
  createdAtRange: string;
  updatedAt: string;
  updatedAtRange: string;
  price: number;
};
const TableBook = () => {
  const [meta, setMeta] = useState<Paginate>({
    current: 1,
    pageSize: 5,
    pages: 0,
    total: 0,
  });
  const actionRef = useRef<ActionType>();
  const [currentDataTable, setCurrentDataTable] = useState<IBookTable[]>([]);
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [dataViewDetail, setDataViewDetail] = useState<IBookTable | null>(null);
  const [dataEdit, setDataEdit] = useState<IBookTable | null>(null);
  const [openModalCreate, setOpenModalCreate] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const { message, notification } = App.useApp();

  const handleDeleteBook = async (id: string) => {
    const res = await deleteBook(id);
    if (res && res.data) {
      message.success("Delete book successfully");
      refreshTable();
    } else {
      notification.error({
        message: "Error",
        description: res.message,
      });
    }
  };
  const refreshTable = () => {
    actionRef.current?.reload();
  };

  const columns: ProColumns<IBookTable>[] = [
    {
      dataIndex: "index",
      valueType: "indexBorder",
      width: 48,
    },
    {
      title: "Id",
      hideInSearch: true,
      dataIndex: "_id",
      render(_, entity) {
        return (
          <a
            onClick={(e) => {
              e.stopPropagation();
              setOpenViewDetail(true);
              setDataViewDetail(entity);
            }}
          >
            {entity._id}
          </a>
        );
      },
    },
    {
      title: "Tên sách",
      dataIndex: "mainText",
      sorter: true,
    },
    {
      title: "Thể loại",
      dataIndex: "category",
      hideInSearch: true,
    },
    {
      title: "Tác giả",
      dataIndex: "author",
      sorter: true,
    },

    {
      title: "Giá tiền",
      dataIndex: "price",
      hideInSearch: true,
      sorter: true,
      render(_, entity) {
        return (
          <>
            {new Intl.NumberFormat("vi-VN", {
              style: "currency",
              currency: "VND",
            }).format(entity.price)}
          </>
        );
      },
    },
    {
      title: "Ngày cập nhật",
      dataIndex: "updatedAt",
      valueType: "date",
      sorter: true,
      hideInSearch: true,
    },
    {
      title: "Action",
      hideInSearch: true,
      render(_, entity) {
        return (
          <>
            <EditTwoTone
              twoToneColor="#f57800"
              style={{ cursor: "pointer", margin: 15 }}
              onClick={() => {
                setDataEdit(entity);
                setOpenModalUpdate(true);
              }}
            />

            <Popconfirm
              title="Xoá người dùng"
              description="Bạn có chắc muốn xoá người dùng này?"
              onConfirm={() => handleDeleteBook(entity._id)}
              okText="Yes"
              cancelText="No"
            >
              <DeleteTwoTone
                twoToneColor="#ff4d4f"
                style={{ cursor: "pointer" }}
              />
            </Popconfirm>
          </>
        );
      },
    },
  ];

  return (
    <>
      <ProTable<IBookTable, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort, filter) => {
          console.log(params, sort, filter);
          let query = "";
          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}`;
            if (params.mainText) {
              query += `&mainText=/${params.mainText}/i`;
            }
            if (params.author) {
              query += `&author=/${params.author}/i`;
            }
            const createDateRange = dateRangeValidate(params.createdAtRange);
            if (createDateRange) {
              query += `&createdAt>=${createDateRange[0]}&createdAt<=${createDateRange[1]}`;
            }
          }
          if (sort && sort.mainText) {
            query += `&sort=${
              sort.mainText === "ascend" ? "mainText" : "-mainText"
            } `;
          }
          query += `&sort=-createdAt`;
          if (sort && sort.author) {
            query += `&sort=${sort.author === "ascend" ? "author" : "-author"}`;
          }
          if (sort && sort.price) {
            query += `&sort=${sort.price === "ascend" ? "price" : "-price"}`;
          }
          console.log(query + "123");
          const res = await getBooksAPI(query);
          if (res.data) {
            setMeta(res.data.meta);
            setCurrentDataTable(res.data?.result ?? []);
          }
          return {
            data: res.data?.result,
            page: 1,
            success: true,
            total: res.data?.meta.total,
          };
        }}
        rowKey="_id"
        pagination={{
          current: meta.current,
          pageSize: meta.pageSize,
          showSizeChanger: true,
          total: meta.total,
          showTotal: (total, range) => (
            <div>
              {range[0]} - {range[1]} trên {total} dòng
            </div>
          ),
        }}
        dateFormatter="string"
        headerTitle="Table book"
        toolBarRender={() => [
          <CSVLink data={currentDataTable} filename="export-book.csv">
            <Button key="button" icon={<ExpandAltOutlined />} type="primary">
              Export
            </Button>
          </CSVLink>,

          <Button
            key="button"
            icon={<CloudUploadOutlined />}
            onClick={() => {
              setOpenModalCreate(true);
            }}
            type="primary"
          >
            Create book
          </Button>,
        ]}
      />
      <BookDetail
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        dataViewDetail={dataViewDetail}
        setDataViewDetail={setDataViewDetail}
      />

      <CreateBook
        openModalCreate={openModalCreate}
        setOpenModalCreate={setOpenModalCreate}
        refreshTable={refreshTable}
      />

      <UpdateBook
        dataEdit={dataEdit}
        setDataEdit={setDataEdit}
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
      />
    </>
  );
};
export default TableBook;
