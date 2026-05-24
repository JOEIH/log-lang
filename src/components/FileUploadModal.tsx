export default function FileUploadModal() {
  return (
    <div
      className="relative flex min-h-52 min-w-64 bg-white p-5"
      onClick={(e) => e.stopPropagation()}
    >
      <form className="flex w-full flex-col gap-4">
        <label
          id="file-upload"
          className="flex-1 cursor-pointer bg-gray-200"
        >
          클릭 or 파일 드래그
          <input
            type="file"
            id="file-upload"
            className="hidden"
          />
        </label>
        <button type="submit">파일 업로드</button>
      </form>
    </div>
  );
}
