import React from "react";
import { CdxButton } from "../codex/CdxButton";

interface PaginationProps {
  pageCount: number;
  onPageChange: (selectedItem: { selected: number }) => void;
  page?: number;
}

type PaginationItem = number | "start-ellipsis";

function getPaginationItems(
  pageCount: number,
  currentPage: number,
): PaginationItem[] {
  if (pageCount <= 3) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  const start = Math.min(Math.max(currentPage - 1, 1), pageCount - 2);
  const windowPages = [start, start + 1, start + 2];

  if (start <= 1) {
    return windowPages;
  }
  if (start === 2) {
    return [1, ...windowPages];
  }
  return [1, "start-ellipsis", ...windowPages];
}

const Pagination: React.FC<PaginationProps> = ({
  pageCount,
  onPageChange,
  page = 1,
}) => {
  const currentPage = Math.min(Math.max(1, page), Math.max(1, pageCount));
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= pageCount;
  const items = getPaginationItems(pageCount, currentPage);

  const handlePrevious = () => {
    if (!isFirstPage) {
      onPageChange({ selected: currentPage - 2 });
    }
  };

  const handleNext = () => {
    if (!isLastPage) {
      onPageChange({ selected: currentPage });
    }
  };

  const handlePageSelect = (pageNumber: number) => {
    if (pageNumber !== currentPage) {
      onPageChange({ selected: pageNumber - 1 });
    }
  };

  return (
    <nav
      aria-label="Pagination"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        margin: "24px 0",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        fontSize: "0.875rem",
        color: "#202122",
      }}
    >
      <CdxButton
        type="button"
        action="quiet"
        disabled={isFirstPage}
        onClick={handlePrevious}
        ariaLabel="Previous page"
      >
        &lt;
      </CdxButton>

      {items.map((item) => {
        if (item === "start-ellipsis") {
          return (
            <span key="start-ellipsis" aria-hidden="true">
              …
            </span>
          );
        }

        const isCurrent = item === currentPage;

        return (
          <CdxButton
            key={item}
            type="button"
            action={isCurrent ? "primary" : "quiet"}
            ariaLabel={`Page ${item}`}
            onClick={() => handlePageSelect(item)}
            {...(isCurrent ? { "aria-current": "page" as const } : {})}
          >
            {item}
          </CdxButton>
        );
      })}

      <CdxButton
        type="button"
        action="quiet"
        disabled={isLastPage}
        onClick={handleNext}
        ariaLabel="Next page"
      >
        &gt;
      </CdxButton>
    </nav>
  );
};

export default Pagination;
