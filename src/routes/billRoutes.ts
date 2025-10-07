import { Router, Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { BillService } from '../services/billService';
import { BillController } from '../controllers/billController';
import { ApiResponse, BillHeaderRequest, BillDetailRequest } from '../types';

const router = Router();

//  * POST /api/bills/generate-number

router.post('/generate-number', BillController.generateNumber);


//  * POST /api/bills

router.post('/', [
  body('customerId')
    .notEmpty()
    .withMessage('Customer ID is required'),
  body('billDate')
    .isISO8601()
    .withMessage('Valid bill date is required'),
  body('paymentType')
    .isIn(['CREDIT', 'CASH'])
    .withMessage('Payment type must be CREDIT or CASH'),
], BillController.create);


//  * GET /api/bills/:id
 
 
router.get('/:id', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
], BillController.getById);


//  * POST /api/bills/:id/items
 
router.post('/:id/items', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
  body('itemId')
    .notEmpty()
    .withMessage('Item ID is required'),
  body('itemCode')
    .notEmpty()
    .withMessage('Item code is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
], BillController.addItem);


router.put('/:id/items/:detailId/quantity', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
  param('detailId')
    .notEmpty()
    .withMessage('Bill detail ID is required'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
], BillController.updateItemQuantity);


router.delete('/:id/items/:detailId', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
  param('detailId')
    .notEmpty()
    .withMessage('Bill detail ID is required'),
], BillController.removeItem);


router.put('/:id/customer', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
  body('customerId')
    .notEmpty()
    .withMessage('Customer ID is required'),
], BillController.updateCustomer);



router.delete('/:id', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
], BillController.deleteBill);



router.post('/:id/recalculate', [
  param('id')
    .notEmpty()
    .withMessage('Bill ID is required'),
], BillController.recalculate);

export default router;

