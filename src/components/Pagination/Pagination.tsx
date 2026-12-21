/*
Copyright 2024 Adobe
All Rights Reserved.

NOTICE: Adobe permits you to use, modify, and distribute this file in
accordance with the terms of the Adobe license agreement accompanying
it.
*/

import { FunctionComponent } from 'preact';
import { useEffect } from 'preact/hooks';

import { useProducts,useTranslation} from '../../context';
interface PaginationProps {
  onPageChange: (page: number | string) => void;
  totalPages: number;
  currentPage: number;
  isOnTop:boolean;
}

export const Pagination: FunctionComponent<PaginationProps> = ({
  onPageChange,
  totalPages,
  currentPage, isOnTop
}) => {

  const productsCtx = useProducts();
  const translation = useTranslation();
  useEffect(() => {
    const { currentPage, totalPages } = productsCtx;
    if (currentPage > totalPages) {
      onPageChange(totalPages);
    }

    return () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps -- clamps a page past the end once, on mount
  }, []);
  const onPrevious = () => {
    if (currentPage > 1) {
      onPageChange(productsCtx.loadPrevPage);
    }
  };

  const onNext = () => {
    if (currentPage < totalPages) {
      onPageChange(productsCtx.loadNextPage);
    }
  };
  const paginationTranslation = translation.ProductsCounter.title.replace('{current}', `${productsCtx.items.length}`);
  const counterTranslation=paginationTranslation.replace('{total}', `${productsCtx.totalCount}`);

  return (<div className="block w-full font-['FuturaBT-Medium']">
    {isOnTop && currentPage > 1 && productsCtx.loadPrevPage!=0 && (
        <div>
          <div className='text-center text-[15px] md:!text-[10px] lg:!text-[15px] leading-[21px] mb-2 '>{counterTranslation}</div>
          <button
              className="p-[0.63rem] w-full text-[18px] md:!text-[15px] lg:!text-[18px] border-[solid] border-[1px] border-black bg-black text-white uppercase hover:border-[#904547] hover:bg-[#904547]"
              onClick={onPrevious}>{translation.PreviousButton.title}</button>
        </div>
    )}


    {!isOnTop && (productsCtx.items.length != productsCtx.totalCount) && productsCtx.loadNextPage <= totalPages && (
        <div>
          <div className='text-center text-[15px] md:!text-[10px] lg:!text-[15px] leading-[21px] mb-2 lg:!mb-3'>{counterTranslation}</div>
          <button
              className="p-[0.63rem] w-full text-[18px] md:!text-[15px] lg:!text-[18px] border-[solid] border-[1px] border-black bg-black text-white uppercase hover:border-[#904547] hover:bg-[#904547]"
              onClick={onNext}>{translation.ShowMoreButton.title}</button>
        </div>
    )}
  </div>);
};

export default Pagination;
