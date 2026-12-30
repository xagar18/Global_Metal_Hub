/**
 * Global Metal Hub — Interactive Focused Calculator Workspace
 *
 * Renders the product-specific input form on the left and the prominent live
 * calculation results, formula trace, and assumption flags on the right.
 */

import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  calculateCircle,
  calculateCoil,
  calculateElbowFitting,
  calculateFlatBar,
  calculateFlatRolled,
  calculateHexBar,
  calculatePipe,
  calculatePlateBlindFlange,
  calculateRing,
  calculateRoundBar,
  calculateSquareBar,
  calculateStructuralSection,
  calculateTube,
  calculateWire,
} from '../../lib/calculators/formulas.ts'
import type {
  CircleCalculatorInputs,
  CoilCalculatorInputs,
  ElbowFittingInputs,
  FlangeCalculatorInputs,
  FlatBarInputs,
  FlatRolledInputs,
  HexBarInputs,
  PipeCalculatorInputs,
  RingCalculatorInputs,
  RoundBarInputs,
  SquareBarInputs,
  StructuralSectionInputs,
  TubeCalculatorInputs,
  WireCalculatorInputs,
} from '../../lib/calculators/formulas.ts'
import {
  createInitialDensitySelection,
  resolveCalculatorDensity,
} from '../../lib/calculators/materials.ts'
import { getProductTypeById } from '../../lib/catalog/queries.ts'
import type {
  CalculationOutput,
  CalculatorDefinition,
  DensitySelectionState,
} from '../../types/calculator.ts'
import {
  DEFAULT_CIRCLE_INPUTS,
  DEFAULT_COIL_INPUTS,
  DEFAULT_ELBOW_INPUTS,
  DEFAULT_FLANGE_INPUTS,
  DEFAULT_FLAT_BAR_INPUTS,
  DEFAULT_HEX_BAR_INPUTS,
  DEFAULT_PIPE_INPUTS,
  DEFAULT_PLATE_INPUTS,
  DEFAULT_RING_INPUTS,
  DEFAULT_ROUND_BAR_INPUTS,
  DEFAULT_SHEET_INPUTS,
  DEFAULT_SQUARE_BAR_INPUTS,
  DEFAULT_STRUCTURAL_INPUTS,
  DEFAULT_TUBE_INPUTS,
  DEFAULT_WIRE_INPUTS,
} from '../../lib/calculators/defaults.ts'
import { ProductFormIcon } from '../catalog/ProductFormIcon.tsx'
import {
  CalculatorInlineResultBar,
  CalculatorMobileResultDock,
  CalculatorResultSummaryCard,
  CalculatorTechnicalDetails,
} from './CalculatorResultPanel.tsx'
import type { DisplayMassUnit } from './CalculatorResultPanel.tsx'
import { MaterialDensitySelector } from './MaterialDensitySelector.tsx'
import {
  FlatBarCalculatorForm,
  HexBarCalculatorForm,
  RoundBarCalculatorForm,
  SquareBarCalculatorForm,
} from './forms/BarCalculatorForms.tsx'
import { CoilCalculatorForm } from './forms/CoilCalculatorForm.tsx'
import {
  CircleCalculatorForm,
  RingCalculatorForm,
} from './forms/FormedCalculatorForms.tsx'
import { PipeCalculatorForm } from './forms/PipeCalculatorForm.tsx'
import {
  ElbowFittingCalculatorForm,
  FlangeCalculatorForm,
} from './forms/PipingComponentCalculatorForms.tsx'
import { PlateCalculatorForm } from './forms/PlateCalculatorForm.tsx'
import { SheetCalculatorForm } from './forms/SheetCalculatorForm.tsx'
import { StructuralSectionCalculatorForm } from './forms/StructuralSectionCalculatorForm.tsx'
import { TubeCalculatorForm } from './forms/TubeCalculatorForm.tsx'
import { WireCalculatorForm } from './forms/WireCalculatorForm.tsx'

export interface CalculatorWorkspaceProps {
  calculator: CalculatorDefinition
  prefillMaterialSlug?: string | null
  prefillGradeSlug?: string | null
}

export function CalculatorWorkspace({
  calculator,
  prefillMaterialSlug,
  prefillGradeSlug,
}: CalculatorWorkspaceProps) {
  const productType = getProductTypeById(calculator.productTypeId)
  const productTypeName = productType?.name ?? calculator.shortTitle

  const buildInitialDensity = (): DensitySelectionState =>
    createInitialDensitySelection({
      productTypeId: calculator.productTypeId,
      defaultMaterialSlug: calculator.defaultMaterialSlug,
      defaultGradeSlug: calculator.defaultGradeSlug,
      prefillMaterialSlug,
      prefillGradeSlug,
    })

  const [densitySelection, setDensitySelection] =
    useState<DensitySelectionState>(buildInitialDensity)
  const [displayUnit, setDisplayUnit] = useState<DisplayMassUnit>('kg')
  const [resetCounter, setResetCounter] = useState(0)

  const [pipeInputs, setPipeInputs] =
    useState<PipeCalculatorInputs>(DEFAULT_PIPE_INPUTS)
  const [tubeInputs, setTubeInputs] =
    useState<TubeCalculatorInputs>(DEFAULT_TUBE_INPUTS)
  const [sheetInputs, setSheetInputs] =
    useState<FlatRolledInputs>(DEFAULT_SHEET_INPUTS)
  const [plateInputs, setPlateInputs] =
    useState<FlatRolledInputs>(DEFAULT_PLATE_INPUTS)
  const [coilInputs, setCoilInputs] =
    useState<CoilCalculatorInputs>(DEFAULT_COIL_INPUTS)
  const [roundBarInputs, setRoundBarInputs] =
    useState<RoundBarInputs>(DEFAULT_ROUND_BAR_INPUTS)
  const [flatBarInputs, setFlatBarInputs] =
    useState<FlatBarInputs>(DEFAULT_FLAT_BAR_INPUTS)
  const [squareBarInputs, setSquareBarInputs] =
    useState<SquareBarInputs>(DEFAULT_SQUARE_BAR_INPUTS)
  const [hexBarInputs, setHexBarInputs] =
    useState<HexBarInputs>(DEFAULT_HEX_BAR_INPUTS)
  const [wireInputs, setWireInputs] =
    useState<WireCalculatorInputs>(DEFAULT_WIRE_INPUTS)
  const [circleInputs, setCircleInputs] =
    useState<CircleCalculatorInputs>(DEFAULT_CIRCLE_INPUTS)
  const [ringInputs, setRingInputs] =
    useState<RingCalculatorInputs>(DEFAULT_RING_INPUTS)
  const [structuralInputs, setStructuralInputs] =
    useState<StructuralSectionInputs>(DEFAULT_STRUCTURAL_INPUTS)
  const [elbowInputs, setElbowInputs] =
    useState<ElbowFittingInputs>(DEFAULT_ELBOW_INPUTS)
  const [flangeInputs, setFlangeInputs] =
    useState<FlangeCalculatorInputs>(DEFAULT_FLANGE_INPUTS)

  const resolvedDensity = useMemo(
    () => resolveCalculatorDensity(densitySelection, calculator.productTypeId),
    [densitySelection, calculator.productTypeId],
  )

  const output: CalculationOutput = useMemo(() => {
    switch (calculator.id) {
      case 'pipe':
        return calculatePipe(pipeInputs, resolvedDensity)
      case 'tube':
        return calculateTube(tubeInputs, resolvedDensity)
      case 'sheet':
        return calculateFlatRolled('sheet', sheetInputs, resolvedDensity)
      case 'plate':
        return calculateFlatRolled('plate', plateInputs, resolvedDensity)
      case 'coil':
        return calculateCoil(coilInputs, resolvedDensity)
      case 'round-bar':
        return calculateRoundBar(roundBarInputs, resolvedDensity)
      case 'flat-bar':
        return calculateFlatBar(flatBarInputs, resolvedDensity)
      case 'square-bar':
        return calculateSquareBar(squareBarInputs, resolvedDensity)
      case 'hex-bar':
        return calculateHexBar(hexBarInputs, resolvedDensity)
      case 'wire':
        return calculateWire(wireInputs, resolvedDensity)
      case 'circle':
        return calculateCircle(circleInputs, resolvedDensity)
      case 'ring':
        return calculateRing(ringInputs, resolvedDensity)
      case 'structural-sections':
        return calculateStructuralSection(structuralInputs, resolvedDensity)
      case 'fittings':
        return calculateElbowFitting(elbowInputs, resolvedDensity)
      case 'flanges':
        return calculatePlateBlindFlange(flangeInputs, resolvedDensity)
    }
  }, [
    calculator.id,
    resolvedDensity,
    pipeInputs,
    tubeInputs,
    sheetInputs,
    plateInputs,
    coilInputs,
    roundBarInputs,
    flatBarInputs,
    squareBarInputs,
    hexBarInputs,
    wireInputs,
    circleInputs,
    ringInputs,
    structuralInputs,
    elbowInputs,
    flangeInputs,
  ])

  const handleReset = () => {
    setDensitySelection(buildInitialDensity())
    setDisplayUnit('kg')
    setResetCounter((prev) => prev + 1)
    switch (calculator.id) {
      case 'pipe':
        setPipeInputs(DEFAULT_PIPE_INPUTS)
        break
      case 'tube':
        setTubeInputs(DEFAULT_TUBE_INPUTS)
        break
      case 'sheet':
        setSheetInputs(DEFAULT_SHEET_INPUTS)
        break
      case 'plate':
        setPlateInputs(DEFAULT_PLATE_INPUTS)
        break
      case 'coil':
        setCoilInputs(DEFAULT_COIL_INPUTS)
        break
      case 'round-bar':
        setRoundBarInputs(DEFAULT_ROUND_BAR_INPUTS)
        break
      case 'flat-bar':
        setFlatBarInputs(DEFAULT_FLAT_BAR_INPUTS)
        break
      case 'square-bar':
        setSquareBarInputs(DEFAULT_SQUARE_BAR_INPUTS)
        break
      case 'hex-bar':
        setHexBarInputs(DEFAULT_HEX_BAR_INPUTS)
        break
      case 'wire':
        setWireInputs(DEFAULT_WIRE_INPUTS)
        break
      case 'circle':
        setCircleInputs(DEFAULT_CIRCLE_INPUTS)
        break
      case 'ring':
        setRingInputs(DEFAULT_RING_INPUTS)
        break
      case 'structural-sections':
        setStructuralInputs(DEFAULT_STRUCTURAL_INPUTS)
        break
      case 'fittings':
        setElbowInputs(DEFAULT_ELBOW_INPUTS)
        break
      case 'flanges':
        setFlangeInputs(DEFAULT_FLANGE_INPUTS)
        break
    }
  }

  return (
    <div className="gmh-stack gmh-stack--md">
      <div className="gmh-calc-workspace">
        {/* LEFT: Focused Product Input Card with Live Inline Readout */}
        <form
          className="gmh-calc-form-card"
          onSubmit={(e) => e.preventDefault()}
          noValidate
          aria-label={`${calculator.title} inputs`}
        >
          <div className="gmh-calc-form-card__head">
            <div className="gmh-calc-form-card__title-group">
              <span className="gmh-calc-dir-card__icon" aria-hidden="true">
                <ProductFormIcon productTypeId={calculator.productTypeId} />
              </span>
              <div>
                <span className="gmh-badge gmh-badge--gold">
                  {calculator.categoryLabel}
                </span>
                <h2 className="gmh-h3" style={{ marginTop: 'var(--space-1)' }}>
                  {calculator.shortTitle} Inputs
                </h2>
              </div>
            </div>

            <button
              type="button"
              className="gmh-btn gmh-btn--ghost gmh-btn--sm"
              onClick={handleReset}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          </div>

          {/* Step 1: Shared Verified Alloy & Density Selector */}
          <MaterialDensitySelector
            idPrefix={`calc-${calculator.id}`}
            productTypeId={calculator.productTypeId}
            productTypeSlug={calculator.productTypeSlug}
            productTypeName={productTypeName}
            selection={densitySelection}
            resolved={resolvedDensity}
            onChange={setDensitySelection}
          />

          {/* Step 2: Bespoke Product-Specific Form */}
          {calculator.id === 'pipe' && (
            <PipeCalculatorForm
              key={resetCounter}
              values={pipeInputs}
              errors={output.errors}
              onChange={setPipeInputs}
            />
          )}
          {calculator.id === 'tube' && (
            <TubeCalculatorForm
              values={tubeInputs}
              errors={output.errors}
              onChange={setTubeInputs}
            />
          )}
          {calculator.id === 'sheet' && (
            <SheetCalculatorForm
              values={sheetInputs}
              errors={output.errors}
              onChange={setSheetInputs}
            />
          )}
          {calculator.id === 'plate' && (
            <PlateCalculatorForm
              values={plateInputs}
              errors={output.errors}
              onChange={setPlateInputs}
            />
          )}
          {calculator.id === 'coil' && (
            <CoilCalculatorForm
              values={coilInputs}
              errors={output.errors}
              onChange={setCoilInputs}
            />
          )}
          {calculator.id === 'round-bar' && (
            <RoundBarCalculatorForm
              values={roundBarInputs}
              errors={output.errors}
              onChange={setRoundBarInputs}
            />
          )}
          {calculator.id === 'flat-bar' && (
            <FlatBarCalculatorForm
              values={flatBarInputs}
              errors={output.errors}
              onChange={setFlatBarInputs}
            />
          )}
          {calculator.id === 'square-bar' && (
            <SquareBarCalculatorForm
              values={squareBarInputs}
              errors={output.errors}
              onChange={setSquareBarInputs}
            />
          )}
          {calculator.id === 'hex-bar' && (
            <HexBarCalculatorForm
              values={hexBarInputs}
              errors={output.errors}
              onChange={setHexBarInputs}
            />
          )}
          {calculator.id === 'wire' && (
            <WireCalculatorForm
              values={wireInputs}
              errors={output.errors}
              onChange={setWireInputs}
            />
          )}
          {calculator.id === 'circle' && (
            <CircleCalculatorForm
              values={circleInputs}
              errors={output.errors}
              onChange={setCircleInputs}
            />
          )}
          {calculator.id === 'ring' && (
            <RingCalculatorForm
              values={ringInputs}
              errors={output.errors}
              onChange={setRingInputs}
            />
          )}
          {calculator.id === 'structural-sections' && (
            <StructuralSectionCalculatorForm
              values={structuralInputs}
              errors={output.errors}
              onChange={setStructuralInputs}
            />
          )}
          {calculator.id === 'fittings' && (
            <ElbowFittingCalculatorForm
              key={resetCounter}
              values={elbowInputs}
              errors={output.errors}
              onChange={setElbowInputs}
            />
          )}
          {calculator.id === 'flanges' && (
            <FlangeCalculatorForm
              values={flangeInputs}
              errors={output.errors}
              onChange={setFlangeInputs}
            />
          )}

          {/* Live Total Weight Bar Directly Below the Inputs (Desktop inline readout) */}
          <CalculatorInlineResultBar
            output={output}
            displayUnit={displayUnit}
          />
        </form>

        {/* Mobile / Tablet Sticky Bottom Live Result Bar (< 900px) */}
        <CalculatorMobileResultDock
          output={output}
          displayUnit={displayUnit}
        />

        {/* RIGHT: Compact Sticky Live Total Weight & Breakdown Card */}
        <CalculatorResultSummaryCard
          output={output}
          displayUnit={displayUnit}
          onDisplayUnitChange={setDisplayUnit}
        />
      </div>

      {/* Below Workspace: Full Derived Geometry, Formula Audit Trace & Assumptions */}
      <CalculatorTechnicalDetails output={output} />
    </div>
  )
}
